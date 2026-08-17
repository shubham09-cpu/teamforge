const invitationService = require('../services/invitation.service');
const { successResponse } = require('../utils/apiResponse');

// POST /api/v1/invitations
const invite = async (req, res, next) => {
    try {
        const { projectId, invitedUserId, message } = req.body;
        const invitation = await invitationService.inviteStudent(
            req.user.user_id, projectId, invitedUserId, message
        );
        return successResponse(res, 201, 'Invitation sent successfully', { invitation });
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/invitations/:id/respond
const respond = async (req, res, next) => {
    try {
        const invitation = await invitationService.respondToInvitation(
            req.params.id, req.user.user_id, req.body.status
        );
        return successResponse(res, 200, `Invitation ${req.body.status.toLowerCase()}`, { invitation });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/invitations/my
const getMyInvitations = async (req, res, next) => {
    try {
        const invitations = await invitationService.getMyInvitations(req.user.user_id);
        return successResponse(res, 200, 'Invitations fetched successfully', { invitations });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/invitations/project/:projectId
const getProjectInvitations = async (req, res, next) => {
    try {
        const invitations = await invitationService.getProjectInvitations(
            req.params.projectId, req.user.user_id
        );
        return successResponse(res, 200, 'Invitations fetched successfully', { invitations });
    } catch (error) {
        next(error);
    }
};

module.exports = { invite, respond, getMyInvitations, getProjectInvitations };