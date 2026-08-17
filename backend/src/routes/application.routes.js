const express = require('express');
const router = express.Router();

const {
    apply, respond, withdraw, getMyApplications, getProjectApplications,
} = require('../controllers/application.controller');
const { applyValidation, respondValidation } = require('../validations/application.validation');
const validate = require('../middleware/validate.middleware');
const { protect } = require('../middleware/auth.middleware');

router.get('/my', protect, getMyApplications);
router.get('/project/:projectId', protect, getProjectApplications);
router.post('/', protect, applyValidation, validate, apply);
router.put('/:id/respond', protect, respondValidation, validate, respond);
router.delete('/:id', protect, withdraw);

module.exports = router;