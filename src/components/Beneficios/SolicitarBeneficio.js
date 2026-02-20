import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { beneficiosService } from '../../services/beneficiosService';
import { useNavigate } from 'react-router-dom';
import { FaGift, FaCheck, FaInfoCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './Beneficios.css';
import LoadingSpinner from '../Common/LoadingSpinner';

const SolicitarBeneficio = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState([]);
  const [selectedCategoria, setSelectedCategoria] = useState(null);
  const [beneficiosDisponiveis, setBeneficiosDisponiveis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    beneficioId: '',
    justificativa: '',
    documentos: [],
    comprovanteRenda: null,
    termosAceitos: false
  });

  useEffect(() => {
    carregarCategorias();
  }, []);

  const carregarCategorias = async () => {
    try {
      // Simulando categorias de benefícios
      const cats = [
        { id: 1, nome: 'Auxílio Transporte', icone: '🚌' },
        { id: 2, nome: 'Auxílio Alimentação', icone: '🍽️' },
        { id: 3, nome: 'Auxílio Material Didático', icone: '📚' },
        { id: 4, nome: 'Auxílio Saúde', icone: '🏥' },
        { id: 5, nome: 'Auxílio Creche', icone: '👶' }
      ];
      setCategorias(cats);
      setLoading(false);
    } catch (error) {
      toast.error('Erro ao carregar categorias');
      setLoading(false);
    }
  };

  const carregarBeneficiosPorCategoria = async (categoriaId) => {
    try {
      setLoading(true);
      // Simulando benefícios por categoria
      const beneficios = [
        {
          id: 1,
          nome: 'Vale Transporte Mensal',
          descricao: 'Auxílio para despesas com transporte público',
          valor: 150.00,
          requisitos: 'Morar a mais de 5km da instituição'
        },
        {
          id: 2,
          nome: 'Vale Transporte Semestral',
          descricao: 'Passe livre por 6 meses',
          valor: 900.00,
          requisitos: 'Renda familiar abaixo de 3 salários mínimos'
        }
      ];
      setBeneficiosDisponiveis(beneficios);
    } catch (error) {
      toast.error('Erro ao carregar benefícios');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCategoria = (categoria) => {
    setSelectedCategoria(categoria);
    carregarBeneficiosPorCategoria(categoria.id);
  };

  const handleSelectBeneficio = (beneficio) => {
    setFormData({ ...formData, beneficioId: beneficio.id });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.termosAceitos) {
      toast.warning('Você precisa aceitar os termos');
      return;
    }

    if (!formData.beneficioId) {
      toast.warning('Selecione um benefício');
      return;
    }

    try {
      setLoading(true);
      const dadosSolicitacao = {
        ...formData,
        usuarioId: user.id,
        categoriaId: selectedCategoria.id,
        dataSolicitacao: new Date().toISOString()
      };
      
      await beneficiosService.solicitarBeneficio(dadosSolicitacao);
      toast.success('Solicitação enviada com sucesso!');
      navigate('/meus-beneficios');
    } catch (error) {
      toast.error('Erro ao enviar solicitação');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="solicitar-beneficio-container">
      <div className="page-header">
        <h1>
          <FaGift className="header-icon" />
          Solicitar Benefício
        </h1>
      </div>

      {!selectedCategoria ? (
        <div className="categorias-grid">
          {categorias.map((categoria) => (
            <div
              key={categoria.id}
              className="categoria-card"
              onClick={() => handleSelectCategoria(categoria)}
            >
              <span className="categoria-icone">{categoria.icone}</span>
              <h3>{categoria.nome}</h3>
            </div>
          ))}
        </div>
      ) : (
        <div className="form-container">
          <div className="selected-categoria">
            <button 
              className="btn-back"
              onClick={() => setSelectedCategoria(null)}
            >
              ← Voltar
            </button>
            <h2>{selectedCategoria.nome}</h2>
          </div>

          <form onSubmit={handleSubmit} className="beneficio-form">
            <div className="beneficios-opcoes">
              <h3>Selecione o benefício desejado:</h3>
              {beneficiosDisponiveis.map((beneficio) => (
                <label key={beneficio.id} className="beneficio-option">
                  <input
                    type="radio"
                    name="beneficioId"
                    value={beneficio.id}
                    checked={formData.beneficioId === beneficio.id}
                    onChange={() => handleSelectBeneficio(beneficio)}
                  />
                  <div className="option-content">
                    <strong>{beneficio.nome}</strong>
                    <p>{beneficio.descricao}</p>
                    <small>Valor: {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(beneficio.valor)}</small>
                    <div className="requisitos">
                      <FaInfoCircle />
                      <span>{beneficio.requisitos}</span>
                    </div>
                  </div>
                </label>
              ))}
            </div>

            <div className="form-group">
              <label htmlFor="justificativa">Justificativa para solicitação *</label>
              <textarea
                id="justificativa"
                name="justificativa"
                value={formData.justificativa}
                onChange={handleInputChange}
                required
                rows="4"
                placeholder="Explique por que você precisa deste benefício..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="comprovanteRenda">Comprovante de Renda *</label>
              <input
                type="file"
                id="comprovanteRenda"
                name="comprovanteRenda"
                onChange={handleInputChange}
                accept=".pdf,.jpg,.jpeg,.png"
                required
              />
              <small>Upload do comprovante de renda familiar (PDF ou imagem)</small>
            </div>

            <div className="form-group">
              <label>Documentos Adicionais (opcional)</label>
              <input
                type="file"
                id="documentos"
                name="documentos"
                onChange={handleInputChange}
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
              />
              <small>Comprovante de residência, declaração escolar, etc.</small>
            </div>

            <div className="form-group termos">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="termosAceitos"
                  checked={formData.termosAceitos}
                  onChange={handleInputChange}
                  required
                />
                <span>Declaro que as informações fornecidas são verdadeiras e concordo com os <a href="/termos-beneficios" target="_blank">termos do programa</a></span>
              </label>
            </div>

            <div className="form-actions">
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

export default SolicitarBeneficio;