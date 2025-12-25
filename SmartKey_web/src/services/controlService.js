import apiClient from './api';

const controlService = {
  unlockDoor: async () => {
    const response = await apiClient.get('/control/unlock');
    return response.data;
  },

  uploadFaceImage: async (formData) => {
    const response = await apiClient.post('/control/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getCurrentFaceImage: async () => {
    const response = await apiClient.get('/control/image', {
      responseType: 'blob',
    });
    return URL.createObjectURL(response.data);
  },

  changePassword: async (password) => {
    const response = await apiClient.post('/config', { password: password });
    return response.data;
  },
};

export default controlService;
