require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// ------------------------
// Middleware
// ------------------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware to debug requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ------------------------
// Database Connection
// ------------------------
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'admin123#',
  database: process.env.DB_NAME || 'appdb',
});
const db = pool.promise();

// ------------------------
// Routes
// ------------------------

// GET all users
app.get('/user', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM apptb');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// CREATE a new user
app.post('/user', async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).send('Name is required');

  try {
    await db.query('INSERT INTO apptb (name) VALUES (?)', [name]);
    res.json({ message: 'User created successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// UPDATE a user (RESTful PUT)
app.put('/user/:id', async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  if (!name) return res.status(400).send('Name is required');

  try {
    const [result] = await db.query('UPDATE apptb SET name = ? WHERE id = ?', [name, id]);
    if (result.affectedRows === 0) {
      return res.status(404).send('User not found');
    }
    res.json({ message: 'User updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// DELETE a user
app.delete('/user/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM apptb WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).send('User not found');
    }
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// ------------------------
// Start Server
// ------------------------
const PORT = process.env.PORT || 3005;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));