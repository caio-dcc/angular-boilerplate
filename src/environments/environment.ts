/**
 * @ComponentPurpose Configuração de ambiente de desenvolvimento.
 * @DataFlow Fornece variáveis de ambiente para Services e interceptors da aplicação.
 * @Security Contém URL base da API — não expor credenciais em ambiente de desenvolvimento.
 */
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8000/api/v1'
};
