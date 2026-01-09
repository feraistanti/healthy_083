# 🥗 API Makanan Sehat - Node.js

API Platform untuk data makanan sehat dengan Node.js + Express + MySQL.

## 🚀 Quick Start (5 Menit)

### 1. Install Dependencies
```bash
npm install
```

### 2. Buat Database
Buka phpMyAdmin, buat database `healthy_food_api`, lalu import `database.sql`

### 3. Seed Data
```bash
npm run seed
```

### 4. Jalankan Server
```bash
npm start
```

### 5. Buka Browser
```
http://localhost:3000
```

---

## 🔐 Login (Setelah Seed)

- Email: `dev@test.com`
- Password: `dev123`

---

## 📖 Cara Pakai

1. Login di `http://localhost:3000/login.html`
2. Generate API Key
3. Gunakan API Key:

```javascript
fetch('http://localhost:3000/api/foods', {
    headers: { 'X-Api-Key': 'hfa_xxxxx' }
})
.then(r => r.json())
.then(d => console.log(d));
```

---

## 📝 API Endpoints

| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/foods` | GET | Semua makanan |
| `/api/foods/:id` | GET | Detail makanan |
| `/api/categories` | GET | Semua kategori |

**WAJIB pakai header:** `X-Api-Key: hfa_xxxxx`

---

## ⚙️ Konfigurasi

Edit `.env` jika perlu:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=healthy_food_api
```

---

## 📂 Struktur

```
├── config/
│   └── database.js
├── middleware/
│   └── auth.js
├── routes/
│   ├── api.js
│   └── auth.js
├── seeders/
│   └── seed.js
├── public/
│   ├── index.html
│   ├── login.html
│   ├── dashboard.html
│   └── css/style.css
├── server.js
├── database.sql
└── .env
```

---

## ⚠️ Penting

**Data HANYA keluar jika API Key valid!**
- ✅ Dengan API Key → Data muncul
- ❌ Tanpa API Key → Error

---

Made with ❤️ using Node.js
