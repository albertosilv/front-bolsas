import api from './api';

export const bolsasService = {
  // Buscar bolsas disponíveis
  getBolsasDisponiveis: async () => {
    try {
      const response = await api.get('/bolsas/disponiveis');
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar bolsas:', error);
      throw error;
    }
  },

  // Buscar bolsas do usuário
  getMinhasBolsas: async (userId) => {
    try {
      const response = await api.get(`/bolsas/usuario/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar bolsas do usuário:', error);
      throw error;
    }
  },

  // Buscar detalhes de uma bolsa
  getBolsaById: async (id) => {
    try {
      const response = await api.get(`/bolsas/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar bolsa:', error);
      throw error;
    }
  },

  // Solicitar bolsa
  solicitarBolsa: async (dados) => {
    try {
      const response = await api.post('/bolsas/solicitar', dados);
      return response.data;
    } catch (error) {
      console.error('Erro ao solicitar bolsa:', error);
      throw error;
    }
  },

  // Verificar elegibilidade
  verificarElegibilidade: async (bolsaId, userId) => {
    try {
      const response = await api.get(`/bolsas/${bolsaId}/elegibilidade/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao verificar elegibilidade:', error);
      throw error;
    }
  }
};