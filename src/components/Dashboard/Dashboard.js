import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  FaGraduationCap, 
  FaGift, 
  FaClock, 
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowRight
} from 'react-icons/fa';
import { bolsasService } from '../../services/bolsasService';
import { beneficiosService } from '../../services/beneficiosService';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    bolsasAtivas: 0,
    beneficiosAtivos: 0,
    solicitacoesPendentes: 0,
    totalRecebido: 0
  });
  const [recentes, setRecentes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      // Simulando dados do dashboard
      setStats({
        bolsasAtivas: 2,
        beneficiosAtivos: 3,
        solicitacoesPendentes: 1,
        totalRecebido: 1250.00
      });

      setRecentes([
        {
          id: 1,
          tipo: 'bolsa',
          nome: 'Bolsa de Estudos Integral',
          status: 'ativa',
          data: '2024-01-15'
        },
        {
          id: 2,
          tipo: 'beneficio',
          nome: 'Auxílio Transporte',
          status: 'ativo',
          data: '2024-01-10'
        },
        {
          id: 3,
          tipo: 'solicitacao',
          nome: 'Auxílio Alimentação',
          status: 'pendente',
          data: '2024-01-20'
        }
      ]);
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      ativa: '#4caf50',
      ativo: '#4caf50',
      pendente: '#ff9800',
      expirado: '#f44336'
    };
    return colors[status] || '#999';
  };

  const getIcon = (tipo) => {
    switch(tipo) {
      case 'bolsa':
        return <FaGraduationCap />;
      case 'beneficio':
        return <FaGift />;
      case 'solicitacao':
        return <FaClock />;
      default:
        return <FaCheckCircle />;
    }
  };

  if (loading) {
    return <div className="loading-spinner">Carregando...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="welcome-section">
        <h1>Olá, {user?.name?.split(' ')[0]}!</h1>
        <p>Bem-vindo ao seu painel de bolsas e benefícios</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon bolsas">
            <FaGraduationCap />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.bolsasAtivas}</span>
            <span className="stat-label">Bolsas Ativas</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon beneficios">
            <FaGift />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.beneficiosAtivos}</span>
            <span className="stat-label">Benefícios Ativos</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pendentes">
            <FaClock />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.solicitacoesPendentes}</span>
            <span className="stat-label">Solicitações Pendentes</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon total">
            <FaCheckCircle />
          </div>
          <div className="stat-info">
            <span className="stat-value">
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              }).format(stats.totalRecebido)}
            </span>
            <span className="stat-label">Total Recebido</span>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section recentes">
          <h2>Atividades Recentes</h2>
          <div className="recentes-list">
            {recentes.map((item) => (
              <div key={item.id} className="recente-item">
                <div className="recente-icon" style={{ color: getStatusColor(item.status) }}>
                  {getIcon(item.tipo)}
                </div>
                <div className="recente-info">
                  <h4>{item.nome}</h4>
                  <p>{new Date(item.data).toLocaleDateString('pt-BR')}</p>
                </div>
                <span 
                  className="recente-status"
                  style={{ backgroundColor: getStatusColor(item.status) }}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="section acoes-rapidas">
          <h2>Ações Rápidas</h2>
          <div className="acoes-grid">
            <button 
              className="acao-card"
              onClick={() => navigate('/solicitar-bolsa')}
            >
              <FaGraduationCap />
              <span>Solicitar Bolsa</span>
              <FaArrowRight className="acao-arrow" />
            </button>

            <button 
              className="acao-card"
              onClick={() => navigate('/solicitar-beneficio')}
            >
              <FaGift />
              <span>Solicitar Benefício</span>
              <FaArrowRight className="acao-arrow" />
            </button>

            <button 
              className="acao-card"
              onClick={() => navigate('/minhas-bolsas')}
            >
              <FaGraduationCap />
              <span>Ver Minhas Bolsas</span>
              <FaArrowRight className="acao-arrow" />
            </button>

            <button 
              className="acao-card"
              onClick={() => navigate('/meus-beneficios')}
            >
              <FaGift />
              <span>Ver Meus Benefícios</span>
              <FaArrowRight className="acao-arrow" />
            </button>
          </div>
        </div>
      </div>

      <div className="alertas-section">
        {stats.solicitacoesPendentes > 0 && (
          <div className="alerta pendente">
            <FaExclamationCircle />
            <span>Você tem {stats.solicitacoesPendentes} solicitação(ões) pendente(s) de análise</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;