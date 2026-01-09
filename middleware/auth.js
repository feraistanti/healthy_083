const jwt = require('jsonwebtoken');
const { ApiKey, Developer } = require('../models');

// Validate API Key
const validateApiKey = async (req, res, next) => {
    try {
        const apiKey = req.headers['x-api-key'];

        if (!apiKey) {
            return res.status(401).json({
                success: false,
                error: '❌ API Key tidak ditemukan! Gunakan header X-Api-Key'
            });
        }

        // Find API Key with Developer
        const keyData = await ApiKey.findOne({
            where: { api_key: apiKey },
            include: [{
                model: Developer,
                attributes: ['status']
            }]
        });

        if (!keyData) {
            return res.status(401).json({
                success: false,
                error: '❌ API Key tidak valid!'
            });
        }

        if (keyData.status !== 'active' || keyData.Developer.status !== 'active') {
            return res.status(403).json({
                success: false,
                error: '❌ API Key tidak aktif!'
            });
        }

        // Update usage count
        await keyData.increment('usage_count');

        req.developer = { id: keyData.developer_id };
        next();
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ success: false, error: 'Server error' });
    }
};

// Authenticate Developer
const authenticateDeveloper = (req, res, next) => {
    const token = req.cookies.dev_token;
    if (!token) return res.redirect('/login.html');

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.developer = decoded;
        next();
    } catch (error) {
        res.clearCookie('dev_token');
        return res.redirect('/login.html');
    }
};

module.exports = { validateApiKey, authenticateDeveloper };