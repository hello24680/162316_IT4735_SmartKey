import apiClient from './api';

const cardService = {
  getCards: async () => {
    const response = await apiClient.get('/card_id');
    return response.data;
  },

  addCard: async (idCard) => {
    const response = await apiClient.post('/card_id', { id_card: idCard });
    return response.data;
  },

  deleteCard: async (id) => {
    const response = await apiClient.delete(`/card_id/${id}`);
    return response.data;
  },
};

export default cardService;
