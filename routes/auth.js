const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { Admin, Developer, ApiKey } = require('../models');
const { Op } = require('sequelize');

// Admin Login
router.post('/admin/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const admin = await Admin.findOne({ where: { email } });

        if (!admin) {
            return res.status(401).json({ success: false, error: 'Email atau password salah' });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Email atau password salah' });
        }

        const token = jwt.sign(
            { id: admin.id, email: admin.email, name: admin.name, role: 'admin' },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.cookie('admin_token', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
        res.json({ success: true, message: 'Login berhasil' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Admin Logout
router.post('/admin/logout', (req, res) => {
    res.clearCookie('admin_token');
    res.json({ success: true });
});

// Admin Get All API Keys
router.get('/admin/api-keys', async (req, res) => {
    try {
        const token = req.cookies.admin_token;
        if (!token) return res.status(401).json({ success: false });

        jwt.verify(token, process.env.JWT_SECRET);

        const keys = await ApiKey.findAll({
            include: [{
                model: Developer,
                attributes: ['name', 'email', 'status']
            }],
            order: [['created_at', 'DESC']]
        });

        res.json({ success: true, data: keys });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Admin Toggle API Key
router.post('/admin/toggle-key/:id', async (req, res) => {
    try {
        const token = req.cookies.admin_token;
        if (!token) return res.status(401).json({ success: false });

        jwt.verify(token, process.env.JWT_SECRET);

        const key = await ApiKey.findByPk(req.params.id);
        const newStatus = key.status === 'active' ? 'inactive' : 'active';
        await key.update({ status: newStatus });

        res.json({ success: true, status: newStatus });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Admin Get Stats
router.get('/admin/stats', async (req, res) => {
    try {
        const token = req.cookies.admin_token;
        if (!token) return res.status(401).json({ success: false });

        jwt.verify(token, process.env.JWT_SECRET);

        const developers = await Developer.count();
        const apiKeys = await ApiKey.count();
        const activeKeys = await ApiKey.count({ where: { status: 'active' } });
        const totalUsage = await ApiKey.sum('usage_count') || 0;

        res.json({
            success: true,
            data: { developers, apiKeys, activeKeys, totalUsage }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Public Register & Generate Key
router.post('/register', async (req, res) => {
    try {
        const { name, email, organization, purpose } = req.body;

        if (!name || !email) {
            return res.status(400).json({ success: false, error: 'Nama dan email wajib diisi' });
        }

        const existing = await Developer.findOne({ where: { email } });
        if (existing) {
            return res.status(400).json({ success: false, error: 'Email sudah terdaftar' });
        }

        const randomPass = Math.random().toString(36).slice(-8);
        const hashedPass = await bcrypt.hash(randomPass, 10);

        const developer = await Developer.create({
            name,
            email,
            password: hashedPass,
            organization: organization || purpose || 'Public User',
            status: 'active'
        });

        const apiKey = 'hfa_' + uuidv4().replace(/-/g, '');

        await ApiKey.create({
            developer_id: developer.id,
            name: `${name}'s Key`,
            api_key: apiKey,
            status: 'active'
        });

        res.status(201).json({
            success: true,
            message: 'API Key berhasil dibuat!',
            data: { name, email, api_key: apiKey }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Developer Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const dev = await Developer.findOne({ where: { email } });

        if (!dev) {
            return res.status(401).json({ success: false, error: 'Email atau password salah' });
        }

        if (dev.status !== 'active') {
            return res.status(403).json({ success: false, error: 'Akun tidak aktif' });
        }

        const isMatch = await bcrypt.compare(password, dev.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Email atau password salah' });
        }

        const token = jwt.sign(
            { id: dev.id, email: dev.email, name: dev.name },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.cookie('dev_token', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
        res.json({ success: true, message: 'Login berhasil' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Logout
router.post('/logout', (req, res) => {
    res.clearCookie('dev_token');
    res.json({ success: true });
});

// Get API Keys
router.get('/api-keys', async (req, res) => {
    try {
        const token = req.cookies.dev_token;
        if (!token) return res.status(401).json({ success: false });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const keys = await ApiKey.findAll({
            where: { developer_id: decoded.id },
            order: [['created_at', 'DESC']]
        });

        res.json({ success: true, data: keys });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Generate API Key
router.post('/generate-key', async (req, res) => {
    try {
        const token = req.cookies.dev_token;
        if (!token) return res.status(401).json({ success: false });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ success: false, error: 'Nama wajib diisi' });
        }

        const apiKey = 'hfa_' + uuidv4().replace(/-/g, '');

        const key = await ApiKey.create({
            developer_id: decoded.id,
            name,
            api_key: apiKey,
            status: 'active'
        });

        res.status(201).json({ success: true, data: key });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Delete API Key
router.delete('/api-key/:id', async (req, res) => {
    try {
        const token = req.cookies.dev_token;
        if (!token) return res.status(401).json({ success: false });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        await ApiKey.destroy({
            where: {
                id: req.params.id,
                developer_id: decoded.id
            }
        });

        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

module.exports = router;