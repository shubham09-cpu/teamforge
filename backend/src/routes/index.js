const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'TeamForge API is running',
        timestamp: new Date().toISOString(),
    });
});

router.use('/auth', require('./auth.routes'));

// Future modules will mount here:
// router.use('/profile', require('./profile.routes'));
// router.use('/projects', require('./project.routes'));
// router.use('/applications', require('./application.routes'));
// router.use('/invitations', require('./invitation.routes'));
// router.use('/teams', require('./team.routes'));
// router.use('/recommendations', require('./recommendation.routes'));
// router.use('/notifications', require('./notification.routes'));

module.exports = router;