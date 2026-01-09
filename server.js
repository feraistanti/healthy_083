const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

// Routes
app.use('/api', require('./routes/api'));
app.use('/auth', require('./routes/auth'));

// Sync Database & Start Server
sequelize.sync({ alter: false }) // Set alter: true untuk auto-update schema
    .then(() => {
        console.log('✅ Database synced (Sequelize)');
        
        app.listen(PORT, () => {
            console.log(`
╔═══════════════════════════════════════╗
║  🥗 API Makanan Sehat                 ║
║  ✅ Server: http://localhost:${PORT}     ║
╚═══════════════════════════════════════╝
            `);
        });
    })
    .catch(err => {
        console.error('❌ Database sync error:', err);
    });