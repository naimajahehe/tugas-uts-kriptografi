const express = require('express');
const bodyParser = require('body-parser');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory database (username -> hashed password)
const users = {};

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Utility: hash password dengan SHA-256
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Route: Registrasi
app.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username dan password wajib diisi.' });
  }

  if (users[username]) {
    return res.status(409).json({ success: false, message: 'Username sudah terdaftar.' });
  }

  const hashedPassword = hashPassword(password);
  users[username] = hashedPassword;

  console.log(`[REGISTER] Username: ${username}`);
  console.log(`[REGISTER] Hash SHA-256: ${hashedPassword}`);

  return res.status(201).json({
    success: true,
    message: 'Registrasi berhasil!',
    data: {
      username,
      hashedPassword,
    },
  });
});

// Route: Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username dan password wajib diisi.' });
  }

  if (!users[username]) {
    return res.status(401).json({ success: false, message: 'Username tidak ditemukan.' });
  }

  const hashedPassword = hashPassword(password);
  const storedHash = users[username];

  console.log(`[LOGIN] Username: ${username}`);
  console.log(`[LOGIN] Hash input  : ${hashedPassword}`);
  console.log(`[LOGIN] Hash tersimpan: ${storedHash}`);

  if (hashedPassword === storedHash) {
    return res.status(200).json({
      success: true,
      message: 'Login berhasil! Selamat datang, ' + username,
      data: {
        username,
        inputHash: hashedPassword,
        storedHash,
        match: true,
      },
    });
  } else {
    return res.status(401).json({
      success: false,
      message: 'Password salah.',
      data: {
        username,
        inputHash: hashedPassword,
        storedHash,
        match: false,
      },
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});