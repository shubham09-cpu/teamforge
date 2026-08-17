import api from './api';

const invitationService = {
  invite: async (projectId, invitedUserId, message) => {
    const response = await api.post('/invitations', { projectId, invitedUserId, message });
    return response.data;
  },
  respond: async (invitationId, status) => {
    const response = await api.put(`/invitations/${invitationId}/respond`, { status });
    return response.data;
  },
  getMyInvitations: async () => {
    const response = await api.get('/invitations/my');
    return response.data;
  },
  getProjectInvitations: async (projectId) => {
    const response = await api.get(`/invitations/project/${projectId}`);
    return response.data;
  },
};

export default invitationService;