require('dotenv').config();

module.exports = {
    port: process.env.PORT || 5000,
    nodeEnv: process.env.NODE_ENV || 'development',

    db: {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        name: process.env.DB_NAME || 'teamforge_db',
    },

    jwt: {
        secret: process.env.JWT_SECRET || 'fallback_secret_change_me',
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },

    clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};