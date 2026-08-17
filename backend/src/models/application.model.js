const { pool } = require('../config/db.config');

const ApplicationModel = {
    create: async (projectId, applicantId, message) => {
        const [result] = await pool.query(
            'INSERT INTO Applications (project_id, applicant_id, message) VALUES (?, ?, ?)',
            [projectId, applicantId, message || null]
        );
        return result.insertId;
    },

    findById: async (applicationId) => {
        const [rows] = await pool.query(
            `SELECT a.*, p.title AS project_title, p.leader_id, u.name AS applicant_name
             FROM Applications a
             JOIN Projects p ON p.project_id = a.project_id
             JOIN Users u ON u.user_id = a.applicant_id
             WHERE a.application_id = ?`,
            [applicationId]
        );
        return rows[0] || null;
    },

    // Check if this student already applied to this project (prevents duplicates)
    findExisting: async (projectId, applicantId) => {
        const [rows] = await pool.query(
            'SELECT * FROM Applications WHERE project_id = ? AND applicant_id = ?',
            [projectId, applicantId]
        );
        return rows[0] || null;
    },

    // Applications a student has sent (their own "My Applications" view)
    findByApplicantId: async (applicantId) => {
        const [rows] = await pool.query(
            `SELECT a.*, p.title AS project_title, p.domain, p.project_status
             FROM Applications a
             JOIN Projects p ON p.project_id = a.project_id
             WHERE a.applicant_id = ?
             ORDER BY a.applied_at DESC`,
            [applicantId]
        );
        return rows;
    },

    // Applications received for a specific project (leader's view)
    findByProjectId: async (projectId) => {
        const [rows] = await pool.query(
            `SELECT a.*, u.name AS applicant_name, u.email AS applicant_email
             FROM Applications a
             JOIN Users u ON u.user_id = a.applicant_id
             WHERE a.project_id = ?
             ORDER BY a.applied_at DESC`,
            [projectId]
        );
        return rows;
    },

    updateStatus: async (applicationId, status) => {
        await pool.query(
            'UPDATE Applications SET status = ?, responded_at = NOW() WHERE application_id = ?',
            [status, applicationId]
        );
    },

    withdraw: async (applicationId) => {
        await pool.query(
            "UPDATE Applications SET status = 'Withdrawn', responded_at = NOW() WHERE application_id = ?",
            [applicationId]
        );
    },
};

module.exports = ApplicationModel;