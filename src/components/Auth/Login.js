import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { FaSignInAlt, FaUniversity } from 'react-icons/fa';
import './Login.css';

const Login = () => {
  const { login, authenticated, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (authenticated) {
      navigate('/dashboard');
    }
  }, [authenticated, navigate]);

  if (loading) {
    return (
      <div className="login-loading">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <FaUniversity className="login-icon" />
          <h1>Sistema de Bolsas e Benefícios</h1>
          <p>Faça login para acessar suas bolsas e benefícios</p>
        </div>
        
        <div className="login-body">
          <button onClick={login} className="login-button">
            <FaSignInAlt className="button-icon" />
            Entrar com Keycloak
          </button>
        </div>
        
        <div className="login-footer">
          <p>Sistema integrado com a plataforma acadêmica</p>
        </div>
      </div>
    </div>
  );
};

export default Login;