const jwt = require('jsonwebtoken');
const config = require('../config/env.config');

// Generate a signed JWT containing the user's ID.
// This token is sent to the frontend and must be attached to every
// future authenticated request (in the Authorization header).
const generateToken = (userId) => {
    return jwt.sign({ userId }, config.jwt.secret, {
        expiresIn: config.jwt.expiresIn,
    });
};

module.exports = generateToken;