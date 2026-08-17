const { pool } = require('../config/db.config');

const createNotification = async (userId, type, title, message, referenceId = null) => {
    await pool.query(
        `INSERT INTO Notifications (user_id, type, title, message, reference_id)
         VALUES (?, ?, ?, ?, ?)`,
        [userId, type, title, message, referenceId]
    );
};

module.exports = { createNotification };