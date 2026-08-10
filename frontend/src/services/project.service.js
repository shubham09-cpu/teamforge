import api from './api';

const projectService = {
  createProject: async (data) => {
    const response = await api.post('/projects', data);
    return response.data;
  },

  browseProjects: async (filters = {}) => {
    const response = await api.get('/projects', { params: filters });
    return response.data;
  },

  getMyProjects: async () => {
    const response = await api.get('/projects/my');
    return response.data;
  },

  getProjectById: async (id) => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },

  updateProject: async (id, data) => {
    const response = await api.put(`/projects/${id}`, data);
    return response.data;
  },

  deleteProject: async (id) => {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  },

  updateProjectSkills: async (id, skills) => {
    const response = await api.put(`/projects/${id}/skills`, { skills });
    return response.data;
  },
};

export default projectService;