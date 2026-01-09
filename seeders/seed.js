const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { sequelize, Admin, Developer, ApiKey, Category, Food } = require('../models');

async function seed() {
    try {
        console.log('🌱 Seeding database with Sequelize...\n');

        // 🔥 MATIKAN FK CHECK (WAJIB MYSQL)
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');

        // 🔄 RESET SEMUA TABLE
        await sequelize.sync({ force: true });

        // 🔥 NYALAKAN LAGI FK CHECK
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');

        console.log('✅ Tables created/reset');

        // ================= ADMIN =================
        const adminPass = await bcrypt.hash('admin123', 10);
        await Admin.create({
            name: 'Administrator',
            email: 'admin@test.com',
            password: adminPass
        });
        console.log('✅ Admin created');

        // ================= CATEGORY =================
        const categories = await Category.bulkCreate([
            { name: 'Buah-buahan', description: 'Buah segar kaya vitamin' },
            { name: 'Sayuran', description: 'Sayuran hijau bernutrisi' },
            { name: 'Protein', description: 'Sumber protein hewani dan nabati' },
            { name: 'Kacang-kacangan', description: 'Kacang bernutrisi tinggi' }
        ]);
        console.log('✅ Categories created');

        // ================= FOOD =================
        await Food.bulkCreate([
            {
                category_id: categories[0].id,
                name: 'Apel',
                description: 'Buah kaya serat dan antioksidan',
                calories: 52,
                protein: 0.3,
                carbohydrates: 13.8,
                fat: 0.2,
                fiber: 2.4,
                vitamins: 'Vitamin C, Vitamin A'
            },
            {
                category_id: categories[0].id,
                name: 'Pisang',
                description: 'Sumber energi cepat dengan kalium tinggi',
                calories: 89,
                protein: 1.1,
                carbohydrates: 22.8,
                fat: 0.3,
                fiber: 2.6,
                vitamins: 'Vitamin B6, Vitamin C'
            },
            {
                category_id: categories[1].id,
                name: 'Brokoli',
                description: 'Sayuran super dengan nutrisi lengkap',
                calories: 34,
                protein: 2.8,
                carbohydrates: 7,
                fat: 0.4,
                fiber: 2.6,
                vitamins: 'Vitamin C, Vitamin K, Folat'
            },
            {
                category_id: categories[2].id,
                name: 'Dada Ayam',
                description: 'Protein tinggi rendah lemak',
                calories: 165,
                protein: 31,
                carbohydrates: 0,
                fat: 3.6,
                fiber: 0,
                vitamins: 'Vitamin B6, Niacin'
            }
        ]);
        console.log('✅ Foods created');

        // ================= DEVELOPER =================
        const devPass = await bcrypt.hash('dev123', 10);
        const developer = await Developer.create({
            name: 'Developer Test',
            email: 'dev@test.com',
            password: devPass,
            organization: 'Test Organization',
            status: 'active'
        });
        console.log('✅ Developer created');

        // ================= API KEY =================
        const apiKey = 'hfa_' + uuidv4().replace(/-/g, '');
        await ApiKey.create({
            developer_id: developer.id,
            name: 'Test API Key',
            api_key: apiKey,
            status: 'active',
            usage_count: 0
        });
        console.log('✅ API Key created');

        // ================= INFO LOGIN =================
        console.log('\n📋 LOGIN CREDENTIALS');
        console.log('━━━━━━━━━━━━━━━━━━━━');
        console.log('ADMIN');
        console.log('Email    : admin@test.com');
        console.log('Password : admin123');
        console.log('\nDEVELOPER');
        console.log('Email    : dev@test.com');
        console.log('Password : dev123');
        console.log('\nAPI KEY');
        console.log(apiKey);
        console.log('━━━━━━━━━━━━━━━━━━━━');

        console.log('\n🎉 Seeding completed successfully!\n');
        process.exit(0);

    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
}

seed();
