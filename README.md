# Tugas UTS Kriptografi - Aplikasi Autentikasi SHA-256

Aplikasi web untuk demonstrasi **sistem autentikasi** dengan enkripsi password menggunakan algoritma **SHA-256**. Dikembangkan sebagai tugas UTS (Ujian Tengah Semester) Kriptografi.

## 📋 Deskripsi Aplikasi

Aplikasi ini menyediakan:
- **Register**: Pengguna dapat membuat akun baru dengan username dan password
- **Login**: Pengguna dapat login dengan username dan password yang sudah terdaftar
- **SHA-256 Hashing**: Password di-hash menggunakan SHA-256 sebelum disimpan
- **Verifikasi Hash**: Sistem menampilkan hash input dan hash tersimpan untuk keperluan verifikasi

### Fitur Utama
- ✅ Registrasi pengguna baru
- ✅ Autentikasi login
- ✅ Hash password SHA-256
- ✅ Tampilan debug hash untuk pembelajaran
- ✅ Responsive UI dengan dark theme modern

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5 + CSS3 (Dark theme modern)
- **Middleware**: body-parser (untuk parsing JSON)
- **Cryptography**: Node.js built-in `crypto` module (SHA-256)

## 📦 Dependencies

```json
{
  "express": "^5.2.1",
  "body-parser": "^2.2.2"
}
```

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js (v14+)
- npm atau yarn

### Instalasi

```bash
# Clone repository
git clone https://github.com/naimajahehe/tugas-uts-kriptografi.git
cd tugas-uts-kriptografi

# Install dependencies
npm install
```

### Menjalankan Server

```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📚 API Endpoints

### 1. POST `/register`
Mendaftarkan pengguna baru

**Request:**
```json
{
  "username": "john_doe",
  "password": "password123"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Registrasi berhasil!",
  "data": {
    "username": "john_doe",
    "hashedPassword": "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Username dan password wajib diisi."
}
```

**Response (Error - 409):**
```json
{
  "success": false,
  "message": "Username sudah terdaftar."
}
```

### 2. POST `/login`
Melakukan autentikasi pengguna

**Request:**
```json
{
  "username": "john_doe",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Login berhasil! Selamat datang, john_doe",
  "data": {
    "username": "john_doe",
    "inputHash": "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3",
    "storedHash": "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3",
    "match": true
  }
}
```

**Response (Error - 401 - User tidak ditemukan):**
```json
{
  "success": false,
  "message": "Username tidak ditemukan."
}
```

**Response (Error - 401 - Password salah):**
```json
{
  "success": false,
  "message": "Password salah.",
  "data": {
    "username": "john_doe",
    "inputHash": "wrong_hash",
    "storedHash": "correct_hash",
    "match": false
  }
}
```

## 🔐 Konsep Keamanan

### SHA-256 Hashing
- Algoritma **one-way**: password tidak dapat di-decrypt
- Setiap password yang sama selalu menghasilkan hash yang sama
- Digunakan untuk menyimpan password secara aman di database
- Saat login, password input di-hash dan dibandingkan dengan hash tersimpan

### Alur Keamanan
1. **Register**: Password → SHA-256 → Hash disimpan
2. **Login**: Password input → SHA-256 → Bandingkan dengan hash tersimpan
3. **Verifikasi**: Jika hash cocok → Login berhasil

## 📂 Struktur File

```
tugas-uts-kriptografi/
├── server.js              # Backend server Express
├── package.json           # Dependencies dan scripts
├── public/
│   └── index.html         # Frontend UI
├── .gitignore            # Git ignore file
└── README.md             # Dokumentasi ini
```

## 🧪 Testing

### Menggunakan Postman/Thunder Client
1. Buka aplikasi REST client
2. Test endpoint `/register` dengan method POST
3. Test endpoint `/login` dengan method POST
4. Lihat hash SHA-256 di response

### Menggunakan Browser
1. Buka `http://localhost:3000`
2. Gunakan form di UI untuk register dan login
3. Lihat preview hash di interface

## 📝 Catatan

- Database menyimpan data **in-memory** (data hilang saat server restart)
- Untuk production, gunakan database yang sebenarnya (MongoDB, PostgreSQL, etc.)
- SHA-256 hanya untuk demonstrasi; untuk production gunakan bcrypt atau argon2
- Selalu gunakan HTTPS untuk transmisi password

## 👨‍💼 Author

- **Nama**: [Nama Anda]
- **NIM**: [NIM Anda]
- **Mata Kuliah**: Kriptografi
- **Tugas**: UTS (Ujian Tengah Semester)

## 📄 License

ISC

## 🤝 Kontribusi

Silakan fork repository ini dan buat pull request untuk kontribusi.

---

**Dibuat dengan ❤️ untuk Tugas UTS Kriptografi**
