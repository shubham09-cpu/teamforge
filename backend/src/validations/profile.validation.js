const { body } = require('express-validator');

const updateProfileValidation = [
    body('branch').optional().trim().isLength({ max: 100 }),
    body('year').optional().isInt({ min: 1, max: 4 }).withMessage('Year must be between 1 and 4'),
    body('rollNumber').optional().trim().isLength({ max: 50 }),
    body('experienceLevel').optional().isIn(['Beginner', 'Intermediate', 'Advanced']),
    body('githubLink').optional({ checkFalsy: true }).isURL().withMessage('Enter a valid GitHub URL'),
    body('portfolioLink').optional({ checkFalsy: true }).isURL().withMessage('Enter a valid portfolio URL'),
    body('bio').optional().trim().isLength({ max: 1000 }),
    body('availability').optional().isIn(['Available', 'Busy', 'Not Available']),
    body('lookingForTeam').optional().isBoolean(),
];

const updateSkillsValidation = [
    body('skills').isArray().withMessage('Skills must be an array'),
    body('skills.*.skillName').notEmpty().withMessage('Skill name is required'),
    body('skills.*.proficiency').isIn(['Beginner', 'Intermediate', 'Advanced']),
];

module.exports = { updateProfileValidation, updateSkillsValidation };