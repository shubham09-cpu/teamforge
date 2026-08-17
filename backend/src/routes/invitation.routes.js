const express = require('express');
const router = express.Router();

const {
    invite, respond, getMyInvitations, getProjectInvitations,
} = require('../controllers/invitation.controller');
const { inviteValidation, respondValidation } = require('../validations/invitation.validation');
const validate = require('../middleware/validate.middleware');
const { protect } = require('../middleware/auth.middleware');

router.get('/my', protect, getMyInvitations);
router.get('/project/:projectId', protect, getProjectInvitations);
router.post('/', protect, inviteValidation, validate, invite);
router.put('/:id/respond', protect, respondValidation, validate, respond);

module.exports = router;