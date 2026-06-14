/**
 * @ComponentPurpose Functional interceptor HTTP para tratamento global de erros.
 * @DataFlow Intercepta respostas HTTP com erro (401, 403, 500+) e executa ações
 *           de recuperação como redirecionamento para login ou exibição de mensagens.
 * @Security Trata erros de autenticação (401) e autorização (403) de forma centralizada.
 */
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          // Token expirado ou inválido — redirecionar para login
          localStorage.removeItem('access_token');
          router.navigate(['/login']);
          break;
        case 403:
          // Sem permissão — redirecionar para página de acesso negado
          console.error('[ErrorInterceptor] Acesso negado (403):', error.message);
          break;
        case 0:
          // Erro de rede — servidor indisponível
          console.error('[ErrorInterceptor] Servidor indisponível:', error.message);
          break;
        default:
          console.error(`[ErrorInterceptor] Erro HTTP ${error.status}:`, error.message);
          break;
      }
      return throwError(() => error);
    })
  );
};
