const express = require('express');
const router = express.Router();
const { Food, Category, ApiKey } = require('../models');
const { validateApiKey } = require('../middleware/auth');

// ===== PUBLIC ENDPOINTS (TANPA API KEY) =====
// Khusus untuk Browse Foods page

router.get('/public/foods', async (req, res) => {
    try {
        const foods = await Food.findAll({
            include: [{
                model: Category,
                attributes: ['id', 'name', 'description']
            }],
            order: [['id', 'ASC']]
        });

        res.json({
            success: true,
            count: foods.length,
            data: foods
        });
    } catch (error) {
        console.error('Error fetching public foods:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

router.get('/public/categories', async (req, res) => {
    try {
        const categories = await Category.findAll({
            order: [['id', 'ASC']]
        });

        res.json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (error) {
        console.error('Error fetching public categories:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

router.get('/public/foods/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const food = await Food.findByPk(id, {
            include: [{
                model: Category,
                attributes: ['id', 'name', 'description']
            }]
        });

        if (!food) {
            return res.status(404).json({
                success: false,
                error: 'Makanan tidak ditemukan'
            });
        }

        res.json({
            success: true,
            data: food
        });
    } catch (error) {
        console.error('Error fetching public food detail:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

// ===== PROTECTED ENDPOINTS (BUTUH API KEY) =====
// Semua endpoint di bawah ini memerlukan API Key

router.use(validateApiKey);

// GET all foods
router.get('/foods', async (req, res) => {
    try {
        const foods = await Food.findAll({
            include: [{
                model: Category,
                attributes: ['id', 'name', 'description']
            }],
            order: [['id', 'ASC']]
        });

        // Update usage count
        if (req.apiKey) {
            await ApiKey.increment('usage_count', {
                where: { id: req.apiKey.id }
            });
        }

        res.json({
            success: true,
            count: foods.length,
            data: foods
        });
    } catch (error) {
        console.error('Error fetching foods:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

// GET food by ID
router.get('/foods/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const food = await Food.findByPk(id, {
            include: [{
                model: Category,
                attributes: ['id', 'name', 'description']
            }]
        });

        if (!food) {
            return res.status(404).json({
                success: false,
                error: 'Makanan tidak ditemukan'
            });
        }

        // Update usage count
        if (req.apiKey) {
            await ApiKey.increment('usage_count', {
                where: { id: req.apiKey.id }
            });
        }

        res.json({
            success: true,
            data: food
        });
    } catch (error) {
        console.error('Error fetching food detail:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

// GET all categories
router.get('/categories', async (req, res) => {
    try {
        const categories = await Category.findAll({
            order: [['id', 'ASC']]
        });

        // Update usage count
        if (req.apiKey) {
            await ApiKey.increment('usage_count', {
                where: { id: req.apiKey.id }
            });
        }

        res.json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

// GET category by ID
router.get('/categories/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const category = await Category.findByPk(id);

        if (!category) {
            return res.status(404).json({
                success: false,
                error: 'Kategori tidak ditemukan'
            });
        }

        // Update usage count
        if (req.apiKey) {
            await ApiKey.increment('usage_count', {
                where: { id: req.apiKey.id }
            });
        }

        res.json({
            success: true,
            data: category
        });
    } catch (error) {
        console.error('Error fetching category detail:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

// GET foods by category
router.get('/categories/:id/foods', async (req, res) => {
    try {
        const { id } = req.params;
        
        const category = await Category.findByPk(id);
        
        if (!category) {
            return res.status(404).json({
                success: false,
                error: 'Kategori tidak ditemukan'
            });
        }

        const foods = await Food.findAll({
            where: { category_id: id },
            include: [{
                model: Category,
                attributes: ['id', 'name', 'description']
            }],
            order: [['id', 'ASC']]
        });

        // Update usage count
        if (req.apiKey) {
            await ApiKey.increment('usage_count', {
                where: { id: req.apiKey.id }
            });
        }

        res.json({
            success: true,
            category: category.name,
            count: foods.length,
            data: foods
        });
    } catch (error) {
        console.error('Error fetching foods by category:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

// SEARCH foods by name
router.get('/search/foods', async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({
                success: false,
                error: 'Query parameter "q" diperlukan'
            });
        }

        const foods = await Food.findAll({
            where: {
                name: {
                    [require('sequelize').Op.like]: `%${q}%`
                }
            },
            include: [{
                model: Category,
                attributes: ['id', 'name', 'description']
            }],
            order: [['id', 'ASC']]
        });

        // Update usage count
        if (req.apiKey) {
            await ApiKey.increment('usage_count', {
                where: { id: req.apiKey.id }
            });
        }

        res.json({
            success: true,
            query: q,
            count: foods.length,
            data: foods
        });
    } catch (error) {
        console.error('Error searching foods:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

// GET API statistics (for current API Key)
router.get('/stats', async (req, res) => {
    try {
        const totalFoods = await Food.count();
        const totalCategories = await Category.count();

        res.json({
            success: true,
            data: {
                total_foods: totalFoods,
                total_categories: totalCategories,
                your_usage: req.apiKey.usage_count,
                api_key_status: req.apiKey.status
            }
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({
            success: false,
            error: 'Terjadi kesalahan server'
        });
    }
});

module.exports = router;