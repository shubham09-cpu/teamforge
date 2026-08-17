const { body, param } = require('express-validator');

const inviteValidation = [
    body('projectId').isInt().withMessage('Valid project ID is required'),
    body('invitedUserId').isInt().withMessage('Valid user ID is required'),
    body('message').optional().trim().isLength({ max: 500 }),
];

const respondValidation = [
    param('id').isInt().withMessage('Valid invitation ID is required'),
    body('status').isIn(['Accepted', 'Rejected']).withMessage('Status must be Accepted or Rejected'),
];

module.exports = { inviteValidation, respondValidation };