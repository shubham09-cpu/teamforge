const { getFullProfile, saveProfile, saveSkills } = require('../services/profile.service');
const SkillModel = require('../models/skill.model');
const ProfileModel = require('../models/profile.model');
const { successResponse } = require('../utils/apiResponse');

// GET /api/v1/profile/me
const getMyProfile = async (req, res, next) => {
    try {
        const data = await getFullProfile(req.user.user_id);
        return successResponse(res, 200, 'Profile fetched successfully', data);
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/profile/me
const updateMyProfile = async (req, res, next) => {
    try {
        const data = await saveProfile(req.user.user_id, req.body);
        return successResponse(res, 200, 'Profile updated successfully', data);
    } catch (error) {
        next(error);
    }
};

// PUT /api/v1/profile/skills
const updateMySkills = async (req, res, next) => {
    try {
        const skills = await saveSkills(req.user.user_id, req.body.skills);
        return successResponse(res, 200, 'Skills updated successfully', { skills });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/profile/skills/all  (master list, for autocomplete/dropdown)
const getAllSkills = async (req, res, next) => {
    try {
        const skills = await SkillModel.findAll();
        return successResponse(res, 200, 'Skills fetched successfully', { skills });
    } catch (error) {
        next(error);
    }
};

// GET /api/v1/profile/:userId  (view another student's public profile)
const getProfileByUserId = async (req, res, next) => {
    try {
        const data = await getFullProfile(req.params.userId);
        if (!data.profile) {
            return successResponse(res, 404, 'Profile not found', null);
        }
        return successResponse(res, 200, 'Profile fetched successfully', data);
    } catch (error) {
        next(error);
    }
};

module.exports = { getMyProfile, updateMyProfile, updateMySkills, getAllSkills, getProfileByUserId };