const jwt = require('jsonwebtoken');
const config = require('../config/env.config');
const UserModel = require('../models/user.model');
const { errorResponse } = require('../utils/apiResponse');

// Verifies the JWT sent in the Authorization header (format: "Bearer <token>")
// and attaches the logged-in user's info to req.user for downstream use.
const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return errorResponse(res, 401, 'Not authorized, no token provided');
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, config.jwt.secret);

        const user = await UserModel.findById(decoded.userId);
        if (!user) {
            return errorResponse(res, 401, 'Not authorized, user no longer exists');
        }

        if (!user.is_active) {
            return errorResponse(res, 403, 'Account is deactivated');
        }

        req.user = user; // available in all subsequent controllers
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return errorResponse(res, 401, 'Session expired, please login again');
        }
        return errorResponse(res, 401, 'Not authorized, invalid token');
    }
};

module.exports = { protect };