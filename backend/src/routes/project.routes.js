const express = require('express');
const router = express.Router();

const {
    createProject, browseProjects, getMyProjects, getProjectById,
    updateProject, deleteProject, updateProjectSkills,
} = require('../controllers/project.controller');
const {
    createProjectValidation, updateProjectValidation, updateProjectSkillsValidation,
} = require('../validations/project.validation');
const validate = require('../middleware/validate.middleware');
const { protect } = require('../middleware/auth.middleware');

router.get('/my', protect, getMyProjects);
router.get('/', protect, browseProjects);
router.post('/', protect, createProjectValidation, validate, createProject);

router.get('/:id', protect, getProjectById);
router.put('/:id', protect, updateProjectValidation, validate, updateProject);
router.delete('/:id', protect, deleteProject);
router.put('/:id/skills', protect, updateProjectSkillsValidation, validate, updateProjectSkills);

module.exports = router;