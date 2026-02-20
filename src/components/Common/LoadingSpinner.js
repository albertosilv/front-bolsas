import React from 'react';
import './Common.css';

const LoadingSpinner = ({ message = 'Carregando...' }) => {
  return (
    <div className="loading-container">
      <div className="spinner-large"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default LoadingSpinner;