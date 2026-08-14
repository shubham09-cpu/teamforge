const { body } = require('express-validator');

const createProjectValidation = [
    body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('domain').optional().trim().isLength({ max: 100 }),
    body('teamSize').isInt({ min: 1 }).withMessage('Team size must be at least 1'),
    body('membersRequired').isInt({ min: 1 }).withMessage('Members required must be at least 1'),
    body('deadline').optional({ checkFalsy: true }).isISO8601().withMessage('Enter a valid date'),
];

const updateProjectValidation = [
    body('title').optional().trim().isLength({ max: 200 }),
    body('description').optional().trim(),
    body('domain').optional().trim().isLength({ max: 100 }),
    body('teamSize').optional().isInt({ min: 1 }),
    body('membersRequired').optional().isInt({ min: 1 }),
    body('deadline').optional({ checkFalsy: true }).isISO8601(),
    body('projectStatus').optional().isIn(['Open', 'In Progress', 'Team Formed', 'Completed', 'Cancelled']),
];

const updateProjectSkillsValidation = [
    body('skills').isArray().withMessage('Skills must be an array'),
    body('skills.*.skillName').notEmpty().withMessage('Skill name is required'),
    body('skills.*.importance').isIn(['Must Have', 'Good to Have']),
];

module.exports = { createProjectValidation, updateProjectValidation, updateProjectSkillsValidation };