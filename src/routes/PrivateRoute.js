import React, { useContext } from 'react';
import { Route, Navigate } from 'react-router-dom';
import { KeycloakContext } from '../contexts/AuthContext';

const PrivateRoute = ({ element, roles = [], ...rest }) => {
  const { authenticated, loading, hasRole } = useContext(KeycloakContext);

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/" />;
  }

  if (roles.length > 0 && !hasRole(roles)) {
    return <Navigate to="/unauthorized" />;
  }

  return element;
};

export default PrivateRoute;