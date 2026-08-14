const { pool } = require('../config/db.config');

const ProjectSkillModel = {
    findByProjectId: async (projectId) => {
        const [rows] = await pool.query(
            `SELECT ps.project_skill_id, ps.importance, s.skill_id, s.skill_name
             FROM ProjectSkills ps
             JOIN Skills s ON s.skill_id = ps.skill_id
             WHERE ps.project_id = ?
             ORDER BY ps.importance ASC, s.skill_name ASC`,
            [projectId]
        );
        return rows;
    },

    // Same "replace all" pattern used for UserSkills — deletes old, inserts new,
    // wrapped in a transaction so it's all-or-nothing.
    replaceAll: async (projectId, skills) => {
        // skills = [{ skillId, importance }, ...]
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            await connection.query('DELETE FROM ProjectSkills WHERE project_id = ?', [projectId]);

            if (skills.length > 0) {
                const values = skills.map((s) => [projectId, s.skillId, s.importance]);
                await connection.query(
                    'INSERT INTO ProjectSkills (project_id, skill_id, importance) VALUES ?',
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

module.exports = ProjectSkillModel;