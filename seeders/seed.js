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
                image:'https://www.bing.com/th/id/OIP.YPpHtYoYoYopLfy9gt-W1AHaIo?w=178&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2',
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
                image:'https://th.bing.com/th/id/OIP.qCUHZOVYNw-yhlrZ3BC7NwAAAA?w=232&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
                description: 'Sumber energi cepat dengan kalium tinggi',
                calories: 89,
                protein: 1.1,
                carbohydrates: 22.8,
                fat: 0.3,
                fiber: 2.6,
                vitamins: 'Vitamin B6, Vitamin C'
            },
            {
                category_id: categories[0].id,
                name: 'Pir',
                image:'https://www.bing.com/th/id/OIP.viHGVywv-lNUvg_eEMMH4QHaHH?w=202&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2',
                description: 'Sumber energi cepat dengan kalium tinggi',
                calories: 57,
                protein: 0.4,
                carbohydrates: 15,
                fat: 0.1,
                fiber: 3.1,
                vitamins: 'Vitamin C, Vitamin K'
            },
            {
                category_id: categories[1].id,
                name: 'Brokoli',
                image:'https://tse3.mm.bing.net/th/id/OIP.3cIUFJ-mXmYzTyi8AyyXsgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
                description: 'Sayuran super dengan nutrisi lengkap',
                calories: 34,
                protein: 2.8,
                carbohydrates: 7,
                fat: 0.4,
                fiber: 2.6,
                vitamins: 'Vitamin C, Vitamin K, Folat'
            },
            {
                category_id: categories[1].id,
                name: 'Wortel',
                image:'https://th.bing.com/th/id/OIP.blfJaZvbo2Cs_jDSANjXqgHaE7?w=297&h=198&c=7&r=0&o=7&pid=1.7&rm=3',
                description: 'Sayuran super dengan nutrisi lengkap',
                calories: 41,
                protein: 0.9,
                carbohydrates: 10,
                fat: 0.2,
                fiber: 2.8,
                vitamins: 'Vitamin A, Vitamin K, Vitamin C'
            },
            {
                category_id: categories[1].id,
                name: 'Bayam',
                image:'https://th.bing.com/th/id/OIP.4oT-jsEQSd23v2rcb6l8uAHaHa?w=180&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
                description: 'Sayuran super dengan nutrisi lengkap',
                calories: 23,
                protein: 2.9,
                carbohydrates: 3.6,
                fat: 0.4,
                fiber: 2.2,
                vitamins: 'Vitamin A, Vitamin C, Vitamin K, Folat'
            },
            {
                category_id: categories[2].id,
                name: 'Dada Ayam',
                image:'https://tse4.mm.bing.net/th/id/OIP.A0CKR2BHUQQAbBWgkRAOpAHaHa?pid=ImgDet&w=191&h=191&c=7&o=7&rm=3',
                description: 'Protein tinggi rendah lemak',
                calories: 165,
                protein: 31,
                carbohydrates: 0,
                fat: 3.6,
                fiber: 0,
                vitamins: 'Vitamin B6, Niacin'
            },
            {
                category_id: categories[2].id,
                name: 'Telur',
                image:'https://s0.bukalapak.com/bukalapak-kontenz-production/content_attachments/86880/original/jenis_telur_main_image.jpg',
                description: 'Protein tinggi rendah lemak',
                calories: 155,
                protein: 13,
                carbohydrates: 1,
                fat: 11,
                fiber: 0,
                vitamins: 'Vitamin A, Vitamin D, Vitamin B12'
            },
            {
                category_id: categories[2].id,
                name: 'Ikan Salmon',
                image:'https://tse2.mm.bing.net/th/id/OIP.vH3yR1ZGwQ4EZjGxO2jATQHaEJ?pid=ImgDet&w=191&h=106&c=7&o=7&rm=3',
                description: 'Protein tinggi rendah lemak',
                calories: 208,
                protein: 20,
                carbohydrates: 0,
                fat: 13,
                fiber: 0,
                vitamins: 'Vitamin D, Vitamin B12, Omega 3'
            },
            {
                category_id: categories[3].id,
                name: 'Almond',
                image:'https://tse2.mm.bing.net/th/id/OIP.CpHc5XUGs5TvWKl2m_H5zgHaHa?pid=ImgDet&w=191&h=191&c=7&o=7&rm=3',
                description: 'Protein tinggi rendah lemak',
                calories: 164,
                protein: 21,
                carbohydrates: 0,
                fat: 3.6,
                fiber: 0,
                vitamins: 'Vitamin B6, K'
            },
            {
                category_id: categories[3].id,
                name: 'Mete',
                image:'https://tse4.mm.bing.net/th/id/OIP.H90MmSVukhRBfIb3cgqTAwAAAA?pid=ImgDet&w=191&h=191&c=7&o=7&rm=3',
                description: 'Protein tinggi rendah lemak',
                calories: 18,
                protein: 9,
                carbohydrates: 9,
                fat: 12,
                fiber: 1,
                vitamins: 'Vitamin B6, K'
            },
            {
                category_id: categories[3].id,
                name: 'Hazelnut',
                image:'https://media.istockphoto.com/photos/hazelnuts-picture-id153712278?k=20&m=153712278&s=170667a&w=0&h=Jd8ZL6t51Akfy67lOpRl4n6tuObI6xfxkmLiGREHMr0=',
                description: 'Protein tinggi rendah lemak',
                calories: 5,
                protein: 4,
                carbohydrates: 5,
                fat: 17,
                fiber: 3,
                vitamins: 'Vitamin B6, K'
            },
             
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
