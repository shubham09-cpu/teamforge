const InvitationModel = require('../models/invitation.model');
const ProjectModel = require('../models/project.model');
const { createNotification } = require('./notification.service');

const inviteStudent = async (leaderId, projectId, invitedUserId, message) => {
    const project = await ProjectModel.findById(projectId);
    if (!project) {
        const error = new Error('Project not found');
        error.statusCode = 404;
        throw error;
    }

    if (project.leader_id !== leaderId) {
        const error = new Error('Only the project leader can send invitations');
        error.statusCode = 403;
        throw error;
    }

    if (invitedUserId === leaderId) {
        const error = new Error('You cannot invite yourself');
        error.statusCode = 400;
        throw error;
    }

    const existing = await InvitationModel.findExisting(projectId, invitedUserId);
    if (existing) {
        const error = new Error('This student has already been invited to this project');
        error.statusCode = 409;
        throw error;
    }

    const invitationId = await InvitationModel.create(projectId, invitedUserId, leaderId, message);

    await createNotification(
        invitedUserId,
        'INVITATION_RECEIVED',
        'New Team Invitation',
        `You've been invited to join the project "${project.title}"`,
        invitationId
    );

    return InvitationModel.findById(invitationId);
};

const respondToInvitation = async (invitationId, userId, status) => {
    const invitation = await InvitationModel.findById(invitationId);
    if (!invitation) {
        const error = new Error('Invitation not found');
        error.statusCode = 404;
        throw error;
    }

    if (invitation.invited_user_id !== userId) {
        const error = new Error('This invitation does not belong to you');
        error.statusCode = 403;
        throw error;
    }

    if (invitation.status !== 'Pending') {
        const error = new Error('This invitation has already been responded to');
        error.statusCode = 400;
        throw error;
    }

    await InvitationModel.updateStatus(invitationId, status);

    await createNotification(
        invitation.leader_id,
        status === 'Accepted' ? 'INVITATION_ACCEPTED' : 'INVITATION_REJECTED',
        `Invitation ${status}`,
        `Your invitation for "${invitation.project_title}" was ${status.toLowerCase()}`,
        invitationId
    );

    return InvitationModel.findById(invitationId);
};

const getMyInvitations = async (userId) => InvitationModel.findByInvitedUserId(userId);

const getProjectInvitations = async (projectId, leaderId) => {
    const project = await ProjectModel.findById(projectId);
    if (!project || project.leader_id !== leaderId) {
        const error = new Error('Only the project leader can view these invitations');
        error.statusCode = 403;
        throw error;
    }
    return InvitationModel.findByProjectId(projectId);
};

module.exports = {
    inviteStudent, respondToInvitation, getMyInvitations, getProjectInvitations,
};