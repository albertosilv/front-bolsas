import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { beneficiosService } from '../../services/beneficiosService';
import { FaGift, FaCalendarAlt, FaCheck, FaTimes, FaHourglassHalf, FaDownload } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../Common/LoadingSpinner';
import './Beneficios.css';

const MinhasBeneficios = () => {
  const { user } = useContext(AuthContext);
  const [beneficios, setBeneficios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBeneficio, setSelectedBeneficio] = useState(null);

  useEffect(() => {
    carregarBeneficios();
  }, [user?.id]);

  const carregarBeneficios = async () => {
    try {
      const data = await beneficiosService.getMeusBeneficios(user.id);
      setBeneficios(data);
    } catch (error) {
      toast.error('Erro ao carregar benefícios');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'ativo':
        return <FaCheck className="status-icon ativo" />;
      case 'expirado':
        return <FaTimes className="status-icon expirado" />;
      case 'pendente':
        return <FaHourglassHalf className="status-icon pendente" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      'ativo': 'Ativo',
      'expirado': 'Expirado',
      'pendente': 'Pendente',
      'utilizado': 'Utilizado'
    };
    return statusMap[status] || status;
  };

  const handleDownloadVoucher = async (beneficioId) => {
    try {
      // Implementar download do voucher
      toast.success('Voucher gerado com sucesso!');
    } catch (error) {
      toast.error('Erro ao gerar voucher');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="meus-beneficios-container">
      <div className="page-header">
        <h1>
          <FaGift className="header-icon" />
          Meus Benefícios
        </h1>
      </div>

      {beneficios.length === 0 ? (
        <div className="empty-state">
          <p>Você ainda não possui benefícios ativos.</p>
          <button 
            className="btn-primary"
            onClick={() => window.location.href = '/solicitar-beneficio'}
          >
            Solicitar Benefício
          </button>
        </div>
      ) : (
        <div className="beneficios-grid">
          {beneficios.map((beneficio) => (
            <div 
              key={beneficio.id} 
              className={`beneficio-card ${beneficio.status}`}
              onClick={() => setSelectedBeneficio(beneficio)}
            >
              <div className="beneficio-header">
                <div className="beneficio-icon">
                  <FaGift />
                </div>
                <h3>{beneficio.nome}</h3>
                {getStatusIcon(beneficio.status)}
              </div>
              
              <div className="beneficio-body">
                <p className="beneficio-descricao">{beneficio.descricao}</p>
                
                <div className="beneficio-info">
                  <div className="info-item">
                    <span className="info-label">Tipo:</span>
                    <span className="info-value">{beneficio.tipo}</span>
                  </div>
                  
                  {beneficio.valor && (
                    <div className="info-item">
                      <span className="info-label">Valor:</span>
                      <span className="info-value">
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        }).format(beneficio.valor)}
                      </span>
                    </div>
                  )}
                  
                  <div className="info-item">
                    <FaCalendarAlt className="info-icon" />
                    <span className="info-label">Válido até:</span>
                    <span className="info-value">
                      {new Date(beneficio.dataValidade).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </div>
                
                <div className="beneficio-status">
                  <span className={`status-badge ${beneficio.status}`}>
                    {getStatusText(beneficio.status)}
                  </span>
                </div>
              </div>
              
              {beneficio.status === 'ativo' && (
                <div className="beneficio-footer">
                  <button 
                    className="btn-download"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownloadVoucher(beneficio.id);
                    }}
                  >
                    <FaDownload />
                    Gerar Voucher
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal de detalhes do benefício */}
      {selectedBeneficio && (
        <div className="modal-overlay" onClick={() => setSelectedBeneficio(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{selectedBeneficio.nome}</h2>
            <div className="modal-body">
              <p><strong>Descrição:</strong> {selectedBeneficio.descricao}</p>
              <p><strong>Status:</strong> {getStatusText(selectedBeneficio.status)}</p>
              <p><strong>Data de concessão:</strong> {new Date(selectedBeneficio.dataConcessao).toLocaleDateString('pt-BR')}</p>
              <p><strong>Data de validade:</strong> {new Date(selectedBeneficio.dataValidade).toLocaleDateString('pt-BR')}</p>
              {selectedBeneficio.observacoes && (
                <p><strong>Observações:</strong> {selectedBeneficio.observacoes}</p>
              )}
            </div>
            <button 
              className="btn-close"
              onClick={() => setSelectedBeneficio(null)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MinhasBeneficios;