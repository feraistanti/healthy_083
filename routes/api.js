const express = require('express');
const router = express.Router();
const { Food, Category } = require('../models');
const { validateApiKey } = require('../middleware/auth');

// GET /api/foods
router.get('/foods', validateApiKey, async (req, res) => {
    try {
        const foods = await Food.findAll({
            include: [{
                model: Category,
                attributes: ['name']
            }],
            order: [['name', 'ASC']]
        });

        res.json({
            success: true,
            data: foods,
            count: foods.length
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// GET /api/foods/:id
router.get('/foods/:id', validateApiKey, async (req, res) => {
    try {
        const food = await Food.findByPk(req.params.id, {
            include: [{
                model: Category,
                attributes: ['name']
            }]
        });

        if (!food) {
            return res.status(404).json({ success: false, error: 'Not found' });
        }

        res.json({ success: true, data: food });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// GET /api/categories
router.get('/categories', validateApiKey, async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json({ success: true, data: categories, count: categories.length });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Error' });
    }
});

module.exports = router;