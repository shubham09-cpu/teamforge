const { body, param } = require('express-validator');

const applyValidation = [
    body('projectId').isInt().withMessage('Valid project ID is required'),
    body('message').optional().trim().isLength({ max: 500 }),
];

const respondValidation = [
    param('id').isInt().withMessage('Valid application ID is required'),
    body('status').isIn(['Accepted', 'Rejected']).withMessage('Status must be Accepted or Rejected'),
];

module.exports = { applyValidation, respondValidation };