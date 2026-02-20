import Keycloak from 'keycloak-js';

// Configuração do Keycloak
const keycloakConfig = {
  url: process.env.REACT_APP_KEYCLOAK_URL, 
  realm: process.env.REACT_APP_KEYCLOAK_REALM, 
  clientId: process.env.REACT_APP_KEYCLOAK_CLIENT_ID
};

const keycloak = new Keycloak(keycloakConfig);

export default keycloak;