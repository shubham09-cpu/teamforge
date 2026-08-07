import api from './api';

const profileService = {
  getMyProfile: async () => {
    const response = await api.get('/profile/me');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/profile/me', profileData);
    return response.data;
  },

  updateSkills: async (skills) => {
    const response = await api.put('/profile/skills', { skills });
    return response.data;
  },

  getAllSkills: async () => {
    const response = await api.get('/profile/skills/all');
    return response.data;
  },

  getProfileByUserId: async (userId) => {
    const response = await api.get(`/profile/${userId}`);
    return response.data;
  },
};

export default profileService;