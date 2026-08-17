const { pool } = require('../config/db.config');

const InvitationModel = {
    create: async (projectId, invitedUserId, invitedBy, message) => {
        const [result] = await pool.query(
            'INSERT INTO Invitations (project_id, invited_user_id, invited_by, message) VALUES (?, ?, ?, ?)',
            [projectId, invitedUserId, invitedBy, message || null]
        );
        return result.insertId;
    },

    findById: async (invitationId) => {
        const [rows] = await pool.query(
            `SELECT i.*, p.title AS project_title, p.leader_id
             FROM Invitations i
             JOIN Projects p ON p.project_id = i.project_id
             WHERE i.invitation_id = ?`,
            [invitationId]
        );
        return rows[0] || null;
    },

    findExisting: async (projectId, invitedUserId) => {
        const [rows] = await pool.query(
            'SELECT * FROM Invitations WHERE project_id = ? AND invited_user_id = ?',
            [projectId, invitedUserId]
        );
        return rows[0] || null;
    },

    // Invitations a student has received (their own "My Invitations" view)
    findByInvitedUserId: async (userId) => {
        const [rows] = await pool.query(
            `SELECT i.*, p.title AS project_title, p.domain, u.name AS invited_by_name
             FROM Invitations i
             JOIN Projects p ON p.project_id = i.project_id
             JOIN Users u ON u.user_id = i.invited_by
             WHERE i.invited_user_id = ?
             ORDER BY i.sent_at DESC`,
            [userId]
        );
        return rows;
    },

    // Invitations sent out for a specific project (leader's view)
    findByProjectId: async (projectId) => {
        const [rows] = await pool.query(
            `SELECT i.*, u.name AS invited_user_name, u.email AS invited_user_email
             FROM Invitations i
             JOIN Users u ON u.user_id = i.invited_user_id
             WHERE i.project_id = ?
             ORDER BY i.sent_at DESC`,
            [projectId]
        );
        return rows;
    },

    updateStatus: async (invitationId, status) => {
        await pool.query(
            'UPDATE Invitations SET status = ?, responded_at = NOW() WHERE invitation_id = ?',
            [status, invitationId]
        );
    },
};

module.exports = InvitationModel;