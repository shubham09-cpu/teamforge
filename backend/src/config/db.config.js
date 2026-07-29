const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a connection pool instead of a single connection.
// Pooling reuses connections across requests — much better for performance
// than opening/closing a new connection on every query.
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'teamforge_db',
    waitForConnections: true,
    connectionLimit: 10,      // max simultaneous connections
    queueLimit: 0,            // unlimited queued requests
    dateStrings: true,        // return DATE/DATETIME as strings, not JS Date objects
});

// Test the connection once when the server starts.
// This gives us an immediate, clear error if credentials/DB name are wrong,
// instead of the app silently failing on the first real query later.
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ MySQL Database connected successfully');
        connection.release();
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        process.exit(1); // stop the server if DB isn't reachable
    }
};

module.exports = { pool, testConnection };