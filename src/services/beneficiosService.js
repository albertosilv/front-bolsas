import api from './api';

export const beneficiosService = {
  // Buscar benefícios disponíveis
  getBeneficiosDisponiveis: async () => {
    try {
      const response = await api.get('/beneficios/disponiveis');
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar benefícios:', error);
      throw error;
    }
  },

  // Buscar benefícios do usuário
  getMeusBeneficios: async (userId) => {
    try {
      const response = await api.get(`/beneficios/usuario/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar benefícios do usuário:', error);
      throw error;
    }
  },

  // Solicitar benefício
  solicitarBeneficio: async (dados) => {
    try {
      const response = await api.post('/beneficios/solicitar', dados);
      return response.data;
    } catch (error) {
      console.error('Erro ao solicitar benefício:', error);
      throw error;
    }
  },

  // Acompanhar solicitação
  acompanharSolicitacao: async (solicitacaoId) => {
    try {
      const response = await api.get(`/beneficios/solicitacao/${solicitacaoId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao acompanhar solicitação:', error);
      throw error;
    }
  }
};