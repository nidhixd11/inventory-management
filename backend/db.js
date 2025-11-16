const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // ← put your MySQL password if you have one
  database: 'inventory_db',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
