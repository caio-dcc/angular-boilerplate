/**
 * @ComponentPurpose Functional interceptor HTTP para anexar token JWT às requisições.
 * @DataFlow Intercepta todas as requisições HTTP de saída e anexa o header Authorization
 *           com o token Bearer obtido do localStorage (preparado para AuthService futuro).
 * @Security Garante que todas as chamadas à FastAPI incluam credenciais de autenticação.
 */
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('access_token');

  if (token) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedReq);
  }

  return next(req);
};
