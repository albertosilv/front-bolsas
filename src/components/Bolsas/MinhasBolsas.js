import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { bolsasService } from '../../services/bolsasService';
import { FaGraduationCap, FaCalendarAlt, FaCheck, FaTimes, FaHourglassHalf } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../Common/LoadingSpinner';
import './Bolsas.css';

const MinhasBolsas = () => {
  const { user } = useContext(AuthContext);
  const [bolsas, setBolsas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('todas');

  useEffect(() => {
    carregarBolsas();
  }, [user?.id]);

  const carregarBolsas = async () => {
    try {
      setLoading(true);
      const data = await bolsasService.getMinhasBolsas(user.id);
      setBolsas(data);
    } catch (error) {
      toast.error('Erro ao carregar bolsas');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'aprovada':
        return <FaCheck className="status-icon aprovada" />;
      case 'reprovada':
        return <FaTimes className="status-icon reprovada" />;
      case 'pendente':
        return <FaHourglassHalf className="status-icon pendente" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      'aprovada': 'Aprovada',
      'reprovada': 'Reprovada',
      'pendente': 'Em Análise',
      'ativa': 'Ativa',
      'encerrada': 'Encerrada'
    };
    return statusMap[status] || status;
  };

  const filteredBolsas = filter === 'todas' 
    ? bolsas 
    : bolsas.filter(b => b.status === filter);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="minhas-bolsas-container">
      <div className="page-header">
        <h1>
          <FaGraduationCap className="header-icon" />
          Minhas Bolsas
        </h1>
        
        <div className="filter-section">
          <label>Filtrar por status:</label>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="todas">Todas</option>
            <option value="pendente">Em Análise</option>
            <option value="aprovada">Aprovadas</option>
            <option value="reprovada">Reprovadas</option>
            <option value="ativa">Ativas</option>
            <option value="encerrada">Encerradas</option>
          </select>
        </div>
      </div>

      {filteredBolsas.length === 0 ? (
        <div className="empty-state">
          <p>Você ainda não possui bolsas cadastradas.</p>
          <button 
            className="btn-primary"
            onClick={() => window.location.href = '/solicitar-bolsa'}
          >
            Solicitar Bolsa
          </button>
        </div>
      ) : (
        <div className="bolsas-grid">
          {filteredBolsas.map((bolsa) => (
            <div key={bolsa.id} className="bolsa-card">
              <div className="bolsa-header">
                <h3>{bolsa.nome}</h3>
                {getStatusIcon(bolsa.status)}
              </div>
              
              <div className="bolsa-body">
                <p className="bolsa-descricao">{bolsa.descricao}</p>
                
                <div className="bolsa-info">
                  <div className="info-item">
                    <span className="info-label">Valor:</span>
                    <span className="info-value">
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      }).format(bolsa.valor)}
                    </span>
                  </div>
                  
                  <div className="info-item">
                    <span className="info-label">Duração:</span>
                    <span className="info-value">{bolsa.duracao} meses</span>
                  </div>
                  
                  <div className="info-item">
                    <FaCalendarAlt className="info-icon" />
                    <span className="info-label">Solicitada em:</span>
                    <span className="info-value">
                      {new Date(bolsa.dataSolicitacao).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </div>
                
                <div className="bolsa-status">
                  <span className={`status-badge ${bolsa.status}`}>
                    {getStatusText(bolsa.status)}
                  </span>
                </div>
              </div>
              
              {bolsa.status === 'aprovada' && (
                <div className="bolsa-footer">
                  <button className="btn-outline">Ver Detalhes</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MinhasBolsas;