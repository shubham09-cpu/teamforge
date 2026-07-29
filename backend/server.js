const app = require('./src/app');
const config = require('./src/config/env.config');
const { testConnection } = require('./src/config/db.config');

const startServer = async () => {
    // Verify DB connection before accepting any requests
    await testConnection();

    app.listen(config.port, () => {
        console.log(`🚀 TeamForge server running in ${config.nodeEnv} mode on port ${config.port}`);
        console.log(`🔗 http://localhost:${config.port}`);
    });
};

startServer();