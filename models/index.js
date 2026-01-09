const sequelize = require('../config/database');
const Admin = require('./Admin');
const Developer = require('./Developer');
const ApiKey = require('./ApiKey');
const Category = require('./Category');
const Food = require('./Food');

// Define Associations
Developer.hasMany(ApiKey, { foreignKey: 'developer_id', onDelete: 'CASCADE' });
ApiKey.belongsTo(Developer, { foreignKey: 'developer_id' });

Category.hasMany(Food, { foreignKey: 'category_id', onDelete: 'CASCADE' });
Food.belongsTo(Category, { foreignKey: 'category_id' });

module.exports = {
    sequelize,
    Admin,
    Developer,
    ApiKey,
    Category,
    Food
};