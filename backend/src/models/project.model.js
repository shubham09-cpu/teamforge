const { pool } = require('../config/db.config');

const ProjectModel = {
    // Create a new project — the creator automatically becomes the "leader"
    create: async (leaderId, data) => {
        const { title, description, domain, teamSize, membersRequired, deadline } = data;

        const [result] = await pool.query(
            `INSERT INTO Projects
                (leader_id, title, description, domain, team_size, members_required, deadline)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [leaderId, title, description, domain, teamSize, membersRequired, deadline || null]
        );
        return result.insertId;
    },

    // Full project details, joined with leader's name for display
    findById: async (projectId) => {
        const [rows] = await pool.query(
            `SELECT p.*, u.name AS leader_name, u.email AS leader_email
             FROM Projects p
             JOIN Users u ON u.user_id = p.leader_id
             WHERE p.project_id = ?`,
            [projectId]
        );
        return rows[0] || null;
    },

    // Browse projects with optional filters (domain, status, skill)
    findAll: async ({ domain, status, skillName, search } = {}) => {
        let query = `
            SELECT DISTINCT p.*, u.name AS leader_name
            FROM Projects p
            JOIN Users u ON u.user_id = p.leader_id
        `;
        const conditions = [];
        const params = [];

        if (skillName) {
            query += ` JOIN ProjectSkills ps ON ps.project_id = p.project_id
                       JOIN Skills s ON s.skill_id = ps.skill_id`;
            conditions.push('s.skill_name LIKE ?');
            params.push(`%${skillName}%`);
        }

        if (domain) {
            conditions.push('p.domain = ?');
            params.push(domain);
        }

        if (status) {
            conditions.push('p.project_status = ?');
            params.push(status);
        }

        if (search) {
            conditions.push('(p.title LIKE ? OR p.description LIKE ?)');
            params.push(`%${search}%`, `%${search}%`);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' ORDER BY p.created_at DESC';

        const [rows] = await pool.query(query, params);
        return rows;
    },

    // Projects created (led) by a specific user
    findByLeaderId: async (leaderId) => {
        const [rows] = await pool.query(
            'SELECT * FROM Projects WHERE leader_id = ? ORDER BY created_at DESC',
            [leaderId]
        );
        return rows;
    },

    update: async (projectId, data) => {
        const { title, description, domain, teamSize, membersRequired, deadline, projectStatus } = data;

        await pool.query(
            `UPDATE Projects SET
                title = COALESCE(?, title),
                description = COALESCE(?, description),
                domain = COALESCE(?, domain),
                team_size = COALESCE(?, team_size),
                members_required = COALESCE(?, members_required),
                deadline = COALESCE(?, deadline),
                project_status = COALESCE(?, project_status)
             WHERE project_id = ?`,
            [title, description, domain, teamSize, membersRequired, deadline, projectStatus, projectId]
        );
    },

    delete: async (projectId) => {
        await pool.query('DELETE FROM Projects WHERE project_id = ?', [projectId]);
    },
};

module.exports = ProjectModel;