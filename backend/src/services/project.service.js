const ProjectModel = require('../models/project.model');
const ProjectSkillModel = require('../models/projectSkill.model');
const SkillModel = require('../models/skill.model');

const createProject = async (leaderId, data) => {
    const projectId = await ProjectModel.create(leaderId, data);
    return getProjectWithSkills(projectId);
};

const getProjectWithSkills = async (projectId) => {
    const project = await ProjectModel.findById(projectId);
    if (!project) {
        const error = new Error('Project not found');
        error.statusCode = 404;
        throw error;
    }
    const skills = await ProjectSkillModel.findByProjectId(projectId);
    return { project, skills };
};

const browseProjects = async (filters) => {
    return ProjectModel.findAll(filters);
};

const getMyProjects = async (leaderId) => {
    return ProjectModel.findByLeaderId(leaderId);
};

// Ensures only the project's leader can edit/delete/manage skills.
const assertIsLeader = async (projectId, userId) => {
    const project = await ProjectModel.findById(projectId);
    if (!project) {
        const error = new Error('Project not found');
        error.statusCode = 404;
        throw error;
    }
    if (project.leader_id !== userId) {
        const error = new Error('Only the project leader can perform this action');
        error.statusCode = 403;
        throw error;
    }
    return project;
};

const updateProject = async (projectId, userId, data) => {
    await assertIsLeader(projectId, userId);
    await ProjectModel.update(projectId, data);
    return getProjectWithSkills(projectId);
};

const deleteProject = async (projectId, userId) => {
    await assertIsLeader(projectId, userId);
    await ProjectModel.delete(projectId);
};

const updateProjectSkills = async (projectId, userId, skillsInput) => {
    await assertIsLeader(projectId, userId);

    const resolved = [];
    for (const item of skillsInput) {
        const skillId = await SkillModel.findOrCreate(item.skillName.trim());
        resolved.push({ skillId, importance: item.importance });
    }

    await ProjectSkillModel.replaceAll(projectId, resolved);
    return ProjectSkillModel.findByProjectId(projectId);
};

module.exports = {
    createProject, getProjectWithSkills, browseProjects, getMyProjects,
    updateProject, deleteProject, updateProjectSkills, assertIsLeader,
};