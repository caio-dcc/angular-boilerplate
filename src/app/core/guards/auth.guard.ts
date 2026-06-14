/**
 * @ComponentPurpose Functional Guard que protege rotas autenticadas.
 * @DataFlow Verifica se o usuário está autenticado via AuthService.
 *           Se não autenticado, redireciona para /login.
 * @Security Impede acesso a rotas protegidas sem autenticação válida.
 */
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated() || authService.hasToken()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
