const logger = require('../utils/logger');

// This must be the LAST middleware added in app.js (after all routes)
const errorHandler = (err, req, res, next) => {
    logger.error(`${req.method} ${req.originalUrl} - ${err.message}`, err);

    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    // MySQL duplicate entry error (e.g. email already exists)
    if (err.code === 'ER_DUP_ENTRY') {
        statusCode = 409;
        message = 'A record with this value already exists.';
    }

    // MySQL foreign key constraint error
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
        statusCode = 400;
        message = 'Referenced record does not exist.';
    }

    res.status(statusCode).json({
        success: false,
        message,
        // Only show stack trace in development, never in production
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
};

// 404 handler — for routes that don't exist at all
const notFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`,
    });
};

module.exports = { errorHandler, notFound };