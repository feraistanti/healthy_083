const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Food = sequelize.define('Food', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'categories',
            key: 'id'
        }
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    image: {
        type: DataTypes.STRING,
        allowNull: true
    },

    calories: {
        type: DataTypes.DECIMAL(8, 2),
        defaultValue: 0
    },
    protein: {
        type: DataTypes.DECIMAL(8, 2),
        defaultValue: 0
    },
    carbohydrates: {
        type: DataTypes.DECIMAL(8, 2),
        defaultValue: 0
    },
    fat: {
        type: DataTypes.DECIMAL(8, 2),
        defaultValue: 0
    },
    fiber: {
        type: DataTypes.DECIMAL(8, 2),
        defaultValue: 0
    },
    vitamins: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'foods',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
});

module.exports = Food;
