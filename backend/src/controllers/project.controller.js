const projectService = require('../services/project.service');
const { successResponse } = require('../utils/apiResponse');

// POST /api/v1/projects
const createProject = async (req, res, next) => {
    try {
        const data = await projectService.createProject(req.user.user_id, req.body);
        return successResponse(res, 201, 'Project created successfully', data);
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/projects  (with optional query filters: ?domain=&status=&skill=&search=)
const browseProjects = async (req, res, next) => {
    try {
        const { domain, status, skill, search } = req.query;
        const projects = await projectService.browseProjects({ domain, status, skillName: skill, search });
        return successResponse(res, 200, 'Projects fetched successfully', { projects });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/projects/my
const getMyProjects = async (req, res, next) => {
    try {
        const projects = await projectService.getMyProjects(req.user.user_id);
        return successResponse(res, 200, 'Your projects fetched successfully', { projects });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/projects/:id
const getProjectById = async (req, res, next) => {
    try {
        const data = await projectService.getProjectWithSkills(req.params.id);
        return successResponse(res, 200, 'Project fetched successfully', data);
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/projects/:id
const updateProject = async (req, res, next) => {
    try {
        const data = await projectService.updateProject(req.params.id, req.user.user_id, req.body);
        return successResponse(res, 200, 'Project updated successfully', data);
    } catch (error) {
        next(error);
    }
};

// DELETE /api/v1/projects/:id
const deleteProject = async (req, res, next) => {
    try {
        await projectService.deleteProject(req.params.id, req.user.user_id);
        return successResponse(res, 200, 'Project deleted successfully');
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/projects/:id/skills
const updateProjectSkills = async (req, res, next) => {
    try {
        const skills = await projectService.updateProjectSkills(req.params.id, req.user.user_id, req.body.skills);
        return successResponse(res, 200, 'Project skills updated successfully', { skills });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProject, browseProjects, getMyProjects, getProjectById,
    updateProject, deleteProject, updateProjectSkills,
};