import React, { useContext } from 'react';
import { KeycloakContext } from '../../contexts/AuthContext';
import './Login.css';

const Login = () => {
  const { login } = useContext(KeycloakContext);

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Sistema de Bolsas e Benefícios</h1>
        <p>Faça login para acessar o sistema</p>
        <button onClick={login} className="login-button">
          Entrar com Keycloak
        </button>
      </div>
    </div>
  );
};

export default Login;