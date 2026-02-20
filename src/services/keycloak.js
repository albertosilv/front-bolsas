import Keycloak from 'keycloak-js';

// Configuração do Keycloak
const keycloakConfig = {
  url: 'http://localhost:8080/auth', // URL do seu Keycloak
  realm: 'sua-realm', // Nome da sua realm
  clientId: 'frontend-bolsas' // Client ID que você criou
};

const keycloak = new Keycloak(keycloakConfig);

export default keycloak;