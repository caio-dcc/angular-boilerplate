/**
 * @ComponentPurpose Definição de rotas da aplicação com lazy loading e proteção por Guard.
 * @DataFlow Login como rota pública inicial. MainLayout como shell protegido por authGuard.
 *           Dashboard como rota padrão após login, Leads abaixo.
 * @Security authGuard protege todas as rotas dentro do MainLayout.
 *           Rota /login é pública (sem guard).
 */
import { Routes } from '@angular/router';
import { MainLayoutComponent } from './features/layout/main-layout.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // ─── Rota Pública: Login ────────────────────────────
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(
        (m) => m.LoginComponent
      ),
    title: 'Login — Lead Manager'
  },

  // ─── Rotas Protegidas (dentro do MainLayout) ───────
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent
          ),
        title: 'Dashboard — Lead Manager'
      },
      {
        path: 'leads',
        loadComponent: () =>
          import('./features/leads/leads-list/leads-list.component').then(
            (m) => m.LeadsListComponent
          ),
        title: 'Painel de Leads — Lead Manager'
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },

  // ─── Fallback ───────────────────────────────────────
  {
    path: '**',
    redirectTo: 'login'
  }
];
