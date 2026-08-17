const applicationService = require('../services/application.service');
const { successResponse } = require('../utils/apiResponse');

// POST /api/v1/applications
const apply = async (req, res, next) => {
    try {
        const { projectId, message } = req.body;
        const application = await applicationService.applyToProject(req.user.user_id, projectId, message);
        return successResponse(res, 201, 'Application submitted successfully', { application });
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/applications/:id/respond
const respond = async (req, res, next) => {
    try {
        const application = await applicationService.respondToApplication(
            req.params.id, req.user.user_id, req.body.status
        );
        return successResponse(res, 200, `Application ${req.body.status.toLowerCase()}`, { application });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/v1/applications/:id
const withdraw = async (req, res, next) => {
    try {
        await applicationService.withdrawApplication(req.params.id, req.user.user_id);
        return successResponse(res, 200, 'Application withdrawn successfully');
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/applications/my
const getMyApplications = async (req, res, next) => {
    try {
        const applications = await applicationService.getMyApplications(req.user.user_id);
        return successResponse(res, 200, 'Applications fetched successfully', { applications });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/applications/project/:projectId
const getProjectApplications = async (req, res, next) => {
    try {
        const applications = await applicationService.getProjectApplications(
            req.params.projectId, req.user.user_id
        );
        return successResponse(res, 200, 'Applications fetched successfully', { applications });
    } catch (error) {
        next(error);
    }
};

module.exports = { apply, respond, withdraw, getMyApplications, getProjectApplications };