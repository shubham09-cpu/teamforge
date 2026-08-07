const { pool } = require('../config/db.config');

const UserSkillModel = {
    // Get all skills for a user, joined with skill names
    findByUserId: async (userId) => {
        const [rows] = await pool.query(
            `SELECT us.user_skill_id, us.proficiency, s.skill_id, s.skill_name, s.category
             FROM UserSkills us
             JOIN Skills s ON s.skill_id = us.skill_id
             WHERE us.user_id = ?
             ORDER BY s.skill_name ASC`,
            [userId]
        );
        return rows;
    },

    // Replace a user's entire skill set in one go (simplest, most predictable approach
    // for a profile "save" action — delete old, insert new).
    replaceAll: async (userId, skills) => {
        // skills = [{ skillId, proficiency }, ...]
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            await connection.query('DELETE FROM UserSkills WHERE user_id = ?', [userId]);

            if (skills.length > 0) {
                const values = skills.map((s) => [userId, s.skillId, s.proficiency]);
                await connection.query(
                    'INSERT INTO UserSkills (user_id, skill_id, proficiency) VALUES ?',
                    [values]
                );
            }

            await connection.commit();
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },
};

module.exports = UserSkillModel;