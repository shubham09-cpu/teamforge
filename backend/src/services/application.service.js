const ApplicationModel = require('../models/application.model');
const ProjectModel = require('../models/project.model');
const { createNotification } = require('./notification.service');

const applyToProject = async (applicantId, projectId, message) => {
    const project = await ProjectModel.findById(projectId);
    if (!project) {
        const error = new Error('Project not found');
        error.statusCode = 404;
        throw error;
    }

    if (project.leader_id === applicantId) {
        const error = new Error('You cannot apply to your own project');
        error.statusCode = 400;
        throw error;
    }

    const existing = await ApplicationModel.findExisting(projectId, applicantId);
    if (existing) {
        const error = new Error('You have already applied to this project');
        error.statusCode = 409;
        throw error;
    }

    const applicationId = await ApplicationModel.create(projectId, applicantId, message);

    await createNotification(
        project.leader_id,
        'APPLICATION_RECEIVED',
        'New Application Received',
        `Someone applied to your project "${project.title}"`,
        applicationId
    );

    return ApplicationModel.findById(applicationId);
};

const respondToApplication = async (applicationId, leaderId, status) => {
    const application = await ApplicationModel.findById(applicationId);
    if (!application) {
        const error = new Error('Application not found');
        error.statusCode = 404;
        throw error;
    }

    if (application.leader_id !== leaderId) {
        const error = new Error('Only the project leader can respond to this application');
        error.statusCode = 403;
        throw error;
    }

    if (application.status !== 'Pending') {
        const error = new Error('This application has already been responded to');
        error.statusCode = 400;
        throw error;
    }

    await ApplicationModel.updateStatus(applicationId, status);

    await createNotification(
        application.applicant_id,
        status === 'Accepted' ? 'APPLICATION_ACCEPTED' : 'APPLICATION_REJECTED',
        `Application ${status}`,
        `Your application for "${application.project_title}" was ${status.toLowerCase()}`,
        applicationId
    );

    return ApplicationModel.findById(applicationId);
};

const withdrawApplication = async (applicationId, applicantId) => {
    const application = await ApplicationModel.findById(applicationId);
    if (!application) {
        const error = new Error('Application not found');
        error.statusCode = 404;
        throw error;
    }
    if (application.applicant_id !== applicantId) {
        const error = new Error('You can only withdraw your own application');
        error.statusCode = 403;
        throw error;
    }
    await ApplicationModel.withdraw(applicationId);
};

const getMyApplications = async (applicantId) => ApplicationModel.findByApplicantId(applicantId);

const getProjectApplications = async (projectId, leaderId) => {
    const project = await ProjectModel.findById(projectId);
    if (!project || project.leader_id !== leaderId) {
        const error = new Error('Only the project leader can view these applications');
        error.statusCode = 403;
        throw error;
    }
    return ApplicationModel.findByProjectId(projectId);
};

module.exports = {
    applyToProject, respondToApplication, withdrawApplication,
    getMyApplications, getProjectApplications,
};