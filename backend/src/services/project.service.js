const ProfileModel = require('../models/profile.model');
const SkillModel = require('../models/skill.model');
const UserSkillModel = require('../models/userSkill.model');

const getFullProfile = async (userId) => {
    const profile = await ProfileModel.findByUserId(userId);
    const skills = await UserSkillModel.findByUserId(userId);
    return { profile, skills };
};

const saveProfile = async (userId, data) => {
    const existing = await ProfileModel.findByUserId(userId);

    if (existing) {
        await ProfileModel.update(userId, data);
    } else {
        await ProfileModel.create(userId, data);
    }

    return getFullProfile(userId);
};

const saveSkills = async (userId, skillsInput) => {
    // skillsInput = [{ skillName, proficiency }, ...]
    const resolved = [];
    for (const item of skillsInput) {
        const skillId = await SkillModel.findOrCreate(item.skillName.trim());
        resolved.push({ skillId, proficiency: item.proficiency });
    }

    await UserSkillModel.replaceAll(userId, resolved);
    return UserSkillModel.findByUserId(userId);
};

module.exports = { getFullProfile, saveProfile, saveSkills };