import api from './api';

const applicationService = {
  apply: async (projectId, message) => {
    const response = await api.post('/applications', { projectId, message });
    return response.data;
  },
  respond: async (applicationId, status) => {
    const response = await api.put(`/applications/${applicationId}/respond`, { status });
    return response.data;
  },
  withdraw: async (applicationId) => {
    const response = await api.delete(`/applications/${applicationId}`);
    return response.data;
  },
  getMyApplications: async () => {
    const response = await api.get('/applications/my');
    return response.data;
  },
  getProjectApplications: async (projectId) => {
    const response = await api.get(`/applications/project/${projectId}`);
    return response.data;
  },
};

export default applicationService;