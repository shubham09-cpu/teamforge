const UserModel = require('../models/user.model');
const { hashPassword, comparePassword } = require('../utils/hashPassword');
const generateToken = require('../utils/generateToken');

const registerUser = async ({ name, email, password }) => {
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
        const error = new Error('An account with this email already exists');
        error.statusCode = 409;
        throw error;
    }

    const passwordHash = await hashPassword(password);
    const userId = await UserModel.create({ name, email, passwordHash });

    const token = generateToken(userId);

    return {
        user: { user_id: userId, name, email },
        token,
    };
};

const loginUser = async ({ email, password }) => {
    const user = await UserModel.findByEmail(email);
    if (!user) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    if (!user.is_active) {
        const error = new Error('Your account has been deactivated');
        error.statusCode = 403;
        throw error;
    }

    const isMatch = await comparePassword(password, user.password_hash);
    if (!isMatch) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    const token = generateToken(user.user_id);

    return {
        user: { user_id: user.user_id, name: user.name, email: user.email },
        token,
    };
};

module.exports = { registerUser, loginUser };