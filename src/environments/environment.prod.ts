/**
 * @ComponentPurpose Configuração de ambiente de produção.
 * @DataFlow Fornece variáveis de ambiente para Services e interceptors da aplicação.
 * @Security URL base de produção da API — manter seguro em variáveis de CI/CD.
 */
export const environment = {
  production: true,
  apiBaseUrl: 'https://api.production.com/api/v1'
};
