const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'inventory_db'
});

db.connect(err => {
    if (err) {
        console.log("MySQL Connection Error:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// GET all items
app.get('/items', (req, res) => {
    const sql = "SELECT * FROM items";
    db.query(sql, (err, data) => {
        if (err) return res.json(err);
        return res.json(data);
    });
});

// INSERT new item
app.post('/items', (req, res) => {
    const sql = "INSERT INTO items (name, sku, quantity, price, category) VALUES (?)";

    const values = [
        req.body.name,
        req.body.sku,
        req.body.quantity,
        req.body.price,
        req.body.category
    ];

    db.query(sql, [values], (err, result) => {
        if (err) return res.json(err);
        return res.json({ success: true, id: result.insertId });
    });
});

app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});
