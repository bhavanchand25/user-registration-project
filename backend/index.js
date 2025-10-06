require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ Connected to MySQL');
});

// Register API
app.post('/api/register', (req, res) => {
  const { full_name, email, date_of_birth, country, state, city, address, phone_number, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 8);
  const sql = `INSERT INTO users (full_name,email,date_of_birth,country,state,city,address,phone_number,password_hash)
               VALUES (?,?,?,?,?,?,?,?,?)`;
  db.query(sql, [full_name, email, date_of_birth, country, state, city, address, phone_number, hashedPassword], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'User registered successfully' });
  });
});

// Login API
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.query(`SELECT * FROM users WHERE email = ?`, [email], (err, results) => {
    if (err || results.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
    const user = results[0];
    const isValid = bcrypt.compareSync(password, user.password_hash);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET);
    res.json({ token });
  });
});

app.get('/api/health', (req, res) => res.send('Backend is working ✅'));

app.listen(process.env.PORT, () => console.log(`🚀 Backend running on port ${process.env.PORT}`));
