import apiClient from './api';

const logService = {
  getLogs: async () => {
    const response = await apiClient.get('/log');
    return response.data;
  },
};

export default logService;
