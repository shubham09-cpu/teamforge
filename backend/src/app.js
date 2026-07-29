const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const config = require('./config/env.config');
const routes = require('./routes/index');
const { errorHandler, notFound } = require('./middleware/error.middleware');

const app = express();

// ---------- Global Middleware ----------

// Allow requests from the React frontend only
app.use(cors({
    origin: config.clientUrl,
    credentials: true,
}));

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded bodies (e.g. simple form submissions)
app.use(express.urlencoded({ extended: true }));

// Log every request to the console in development mode
if (config.nodeEnv === 'development') {
    app.use(morgan('dev'));
}

// ---------- Routes ----------

// All routes are prefixed with /api/v1
app.use('/api/v1', routes);

// Simple root route to confirm the server is up
app.get('/', (req, res) => {
    res.send('TeamForge Backend API is running 🚀');
});

// ---------- Error Handling ----------
// Order matters: notFound catches unmatched routes,
// errorHandler catches everything else (must be last).
app.use(notFound);
app.use(errorHandler);

module.exports = app;