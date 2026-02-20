import React, { createContext, useState, useEffect } from 'react';
import keycloak from '../services/keycloak';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const auth = await keycloak.init({
          onLoad: 'check-sso',
          checkLoginIframe: false,
          pkceMethod: 'S256'
        });

        if (auth) {
          setAuthenticated(true);
          setToken(keycloak.token);
          
          // Carrega informações do usuário
          const userInfo = await keycloak.loadUserInfo();
          const userData = {
            id: userInfo.sub,
            name: userInfo.name || userInfo.preferred_username,
            email: userInfo.email,
            username: userInfo.preferred_username,
            roles: keycloak.tokenParsed?.realm_access?.roles || []
          };
          setUser(userData);
          
          // Armazenar usuário no localStorage
          localStorage.setItem('user', JSON.stringify(userData));
        }
      } catch (error) {
        console.error('Erro na inicialização do Keycloak:', error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = () => {
    keycloak.login({
      redirectUri: window.location.origin + '/dashboard'
    });
  };

  const logout = () => {
    keycloak.logout({
      redirectUri: window.location.origin
    });
    localStorage.removeItem('user');
  };

  const getToken = () => {
    return keycloak.token;
  };

  const updateToken = async () => {
    try {
      await keycloak.updateToken(30);
      setToken(keycloak.token);
      return keycloak.token;
    } catch (error) {
      console.error('Erro ao atualizar token:', error);
      login();
    }
  };

  return (
    <AuthContext.Provider value={{
      authenticated,
      user,
      loading,
      login,
      logout,
      getToken,
      updateToken
    }}>
      {children}
    </AuthContext.Provider>
  );
};