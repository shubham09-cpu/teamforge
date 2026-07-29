const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 10;

// Hash a plain-text password before storing it
const hashPassword = async (plainPassword) => {
    return await bcrypt.hash(plainPassword, SALT_ROUNDS);
};

// Compare a plain-text password against the stored hash during login
const comparePassword = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
};

module.exports = { hashPassword, comparePassword };