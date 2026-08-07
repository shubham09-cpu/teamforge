const { pool } = require('../config/db.config');

const ProfileModel = {
    // Fetch profile for a given user (joined with basic user info)
    findByUserId: async (userId) => {
        const [rows] = await pool.query(
            `SELECT p.*, u.name, u.email
             FROM Profiles p
             JOIN Users u ON u.user_id = p.user_id
             WHERE p.user_id = ?`,
            [userId]
        );
        return rows[0] || null;
    },

    // Create a profile row for a user (called the first time they save their profile)
    create: async (userId, data) => {
        const {
            branch, year, rollNumber, experienceLevel, githubLink,
            portfolioLink, bio, availability, lookingForTeam,
        } = data;

        const [result] = await pool.query(
            `INSERT INTO Profiles
                (user_id, branch, year, roll_number, experience_level, github_link,
                 portfolio_link, bio, availability, looking_for_team)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userId, branch, year, rollNumber, experienceLevel, githubLink,
             portfolioLink, bio, availability, lookingForTeam]
        );
        return result.insertId;
    },

    // Update an existing profile (partial updates supported via COALESCE)
    update: async (userId, data) => {
        const {
            branch, year, rollNumber, experienceLevel, githubLink,
            portfolioLink, bio, availability, lookingForTeam,
        } = data;

        await pool.query(
            `UPDATE Profiles SET
                branch = COALESCE(?, branch),
                year = COALESCE(?, year),
                roll_number = COALESCE(?, roll_number),
                experience_level = COALESCE(?, experience_level),
                github_link = COALESCE(?, github_link),
                portfolio_link = COALESCE(?, portfolio_link),
                bio = COALESCE(?, bio),
                availability = COALESCE(?, availability),
                looking_for_team = COALESCE(?, looking_for_team)
             WHERE user_id = ?`,
            [branch, year, rollNumber, experienceLevel, githubLink,
             portfolioLink, bio, availability, lookingForTeam, userId]
        );
    },

    // Mark whether a user is currently part of a team (used later by Team module)
    setAlreadyInTeam: async (userId, value) => {
        await pool.query(
            'UPDATE Profiles SET already_in_team = ? WHERE user_id = ?',
            [value, userId]
        );
    },
};

module.exports = ProfileModel;