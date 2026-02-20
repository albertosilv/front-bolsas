import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { bolsasService } from '../../services/bolsasService';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaCheck, FaInfoCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './Bolsas.css';

const SolicitarBolsa = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bolsasDisponiveis, setBolsasDisponiveis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBolsa, setSelectedBolsa] = useState(null);
  const [formData, setFormData] = useState({
    bolsaId: '',
    justificativa: '',
    documentos: [],
    rendaFamiliar: '',
    coeficienteRendimento: '',
    termosAceitos: false
  });
  const [step, setStep] = useState(1);

  useEffect(() => {
    carregarBolsas();
  }, []);

  const carregarBolsas = async () => {
    try {
      const data = await bolsasService.getBolsasDisponiveis();
      setBolsasDisponiveis(data);
    } catch (error) {
      toast.error('Erro ao carregar bolsas disponíveis');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectBolsa = (bolsa) => {
    setSelectedBolsa(bolsa);
    setFormData({ ...formData, bolsaId: bolsa.id });
    setStep(2);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      setFormData({ ...formData, [name]: Array.from(files) });
    } else if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.termosAceitos) {
      toast.warning('Você precisa aceitar os termos para continuar');
      return;
    }

    try {
      setLoading(true);
      const dadosSolicitacao = {
        ...formData,
        usuarioId: user.id,
        usuarioNome: user.name,
        usuarioEmail: user.email,
        dataSolicitacao: new Date().toISOString()
      };
      
      await bolsasService.solicitarBolsa(dadosSolicitacao);
      toast.success('Solicitação enviada com sucesso!');
      navigate('/minhas-bolsas');
    } catch (error) {
      toast.error('Erro ao enviar solicitação');
    } finally {
      setLoading(false);
    }
  };

  const filteredBolsas = bolsasDisponiveis.filter(bolsa =>
    bolsa.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bolsa.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && step === 1) {
    return <div className="loading-spinner">Carregando...</div>;
  }

  return (
    <div className="solicitar-bolsa-container">
      <div className="page-header">
        <h1>Solicitar Bolsa</h1>
        <div className="progress-bar">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <span>1</span>
            <p>Selecionar Bolsa</p>
          </div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <span>2</span>
            <p>Preencher Dados</p>
          </div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <span>3</span>
            <p>Confirmar</p>
          </div>
        </div>
      </div>

      {step === 1 && (
        <div className="step-selecionar">
          <div className="search-section">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Buscar bolsas disponíveis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="bolsas-list">
            {filteredBolsas.map((bolsa) => (
              <div key={bolsa.id} className="bolsa-item">
                <div className="bolsa-info">
                  <h3>{bolsa.nome}</h3>
                  <p>{bolsa.descricao}</p>
                  <div className="bolsa-meta">
                    <span>Valor: {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(bolsa.valor)}</span>
                    <span>Vagas: {bolsa.vagas}</span>
                    <span>Prazo: {new Date(bolsa.prazoInscricao).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
                <button 
                  className="btn-select"
                  onClick={() => handleSelectBolsa(bolsa)}
                >
                  Selecionar
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 2 && selectedBolsa && (
        <div className="step-formulario">
          <div className="selected-bolsa-info">
            <h2>Bolsa Selecionada: {selectedBolsa.nome}</h2>
            <p>{selectedBolsa.descricao}</p>
          </div>

          <form onSubmit={handleSubmit} className="solicitacao-form">
            <div className="form-group">
              <label htmlFor="justificativa">Justificativa para solicitação *</label>
              <textarea
                id="justificativa"
                name="justificativa"
                value={formData.justificativa}
                onChange={handleInputChange}
                required
                rows="5"
                placeholder="Explique por que você merece esta bolsa..."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="rendaFamiliar">Renda Familiar Mensal *</label>
                <input
                  type="number"
                  id="rendaFamiliar"
                  name="rendaFamiliar"
                  value={formData.rendaFamiliar}
                  onChange={handleInputChange}
                  required
                  placeholder="R$ 0,00"
                />
              </div>

              <div className="form-group">
                <label htmlFor="coeficienteRendimento">Coeficiente de Rendimento *</label>
                <input
                  type="number"
                  id="coeficienteRendimento"
                  name="coeficienteRendimento"
                  value={formData.coeficienteRendimento}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                  max="10"
                  placeholder="0.0 - 10.0"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Documentos Comprobatórios *</label>
              <div className="file-upload">
                <input
                  type="file"
                  id="documentos"
                  name="documentos"
                  onChange={handleInputChange}
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                <label htmlFor="documentos" className="file-label">
                  Escolher arquivos
                </label>
                <span className="file-info">
                  {formData.documentos.length > 0 
                    ? `${formData.documentos.length} arquivo(s) selecionado(s)`
                    : 'Nenhum arquivo selecionado'}
                </span>
              </div>
              <small>Formatos aceitos: PDF, JPG, PNG (máx. 5MB cada)</small>
            </div>

            <div className="form-group termos">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="termosAceitos"
                  checked={formData.termosAceitos}
                  onChange={handleInputChange}
                />
                <span>Li e concordo com os <a href="/termos" target="_blank">termos e condições</a> do programa de bolsas</span>
              </label>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setStep(1)}
              >
                Voltar
              </button>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Enviando...' : 'Enviar Solicitação'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SolicitarBolsa;