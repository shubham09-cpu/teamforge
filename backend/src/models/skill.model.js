const { pool } = require('../config/db.config');

const SkillModel = {
    // Get the full master list of skills (used for dropdowns/autocomplete)
    findAll: async () => {
        const [rows] = await pool.query('SELECT * FROM Skills ORDER BY skill_name ASC');
        return rows;
    },

    findByName: async (skillName) => {
        const [rows] = await pool.query(
            'SELECT * FROM Skills WHERE skill_name = ?',
            [skillName]
        );
        return rows[0] || null;
    },

    // Create a skill if it doesn't already exist (students can add new skills freely)
    findOrCreate: async (skillName, category = null) => {
        const existing = await SkillModel.findByName(skillName);
        if (existing) return existing.skill_id;

        const [result] = await pool.query(
            'INSERT INTO Skills (skill_name, category) VALUES (?, ?)',
            [skillName, category]
        );
        return result.insertId;
    },
};

module.exports = SkillModel;