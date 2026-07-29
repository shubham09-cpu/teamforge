const { pool } = require('../config/db.config');

const UserModel = {
    // Create a new user
    create: async ({ name, email, passwordHash }) => {
        const [result] = await pool.query(
            'INSERT INTO Users (name, email, password_hash) VALUES (?, ?, ?)',
            [name, email, passwordHash]
        );
        return result.insertId;
    },

    // Find a user by email (used during login & duplicate-check on register)
    findByEmail: async (email) => {
        const [rows] = await pool.query(
            'SELECT * FROM Users WHERE email = ?',
            [email]
        );
        return rows[0] || null;
    },

    // Find a user by ID (used by auth middleware to attach req.user)
    findById: async (userId) => {
        const [rows] = await pool.query(
            'SELECT user_id, name, email, is_active, created_at FROM Users WHERE user_id = ?',
            [userId]
        );
        return rows[0] || null;
    },
};

module.exports = UserModel;