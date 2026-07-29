const { registerUser, loginUser } = require('../services/auth.service');
const UserModel = require('../models/user.model');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// POST /api/v1/auth/register
const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const { user, token } = await registerUser({ name, email, password });

        return successResponse(res, 201, 'Account created successfully', { user, token });
    } catch (error) {
        next(error); // handled by centralized error.middleware
    }
};

// POST /api/v1/auth/login
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const { user, token } = await loginUser({ email, password });

        return successResponse(res, 200, 'Login successful', { user, token });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/auth/me  (protected — used to verify token & fetch current user)
const getMe = async (req, res, next) => {
    try {
        // req.user is already set by the `protect` middleware
        return successResponse(res, 200, 'User fetched successfully', { user: req.user });
    } catch (error) {
        next(error);
    }
};

// POST /api/v1/auth/logout
// Since JWT is stateless, "logout" is really just the frontend deleting the token.
// This endpoint exists mainly for consistency / future blacklist logic if needed.
const logout = async (req, res) => {
    return successResponse(res, 200, 'Logged out successfully');
};

module.exports = { register, login, getMe, logout };