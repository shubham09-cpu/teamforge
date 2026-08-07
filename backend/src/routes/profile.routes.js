const express = require('express');
const router = express.Router();

const {
    getMyProfile, updateMyProfile, updateMySkills, getAllSkills, getProfileByUserId,
} = require('../controllers/profile.controller');
const { updateProfileValidation, updateSkillsValidation } = require('../validations/profile.validation');
const validate = require('../middleware/validate.middleware');
const { protect } = require('../middleware/auth.middleware');

// IMPORTANT: /skills/all and /me must come BEFORE /:userId,
// otherwise Express would treat "me" or "skills" as a userId param.
router.get('/skills/all', protect, getAllSkills);
router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateProfileValidation, validate, updateMyProfile);
router.put('/skills', protect, updateSkillsValidation, validate, updateMySkills);
router.get('/:userId', protect, getProfileByUserId);

module.exports = router;