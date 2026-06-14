/**
 * @ComponentPurpose Service de autenticação que gerencia o estado do usuário via Signals.
 * @DataFlow Mantém estado de autenticação reativo (usuário logado, token, loading).
 *           Expõe métodos login/logout que comunicam com a FastAPI.
 *           Utilizado pelo AuthGuard para proteger rotas e pelo AuthInterceptor para tokens.
 * @Security Armazena token JWT no localStorage. Gerencia ciclo de vida da sessão.
 */
import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay, tap } from 'rxjs';
import { ApiService } from './api.service';

/** Interface do usuário autenticado */
export interface AuthUser {
  id: string;
  nome: string;
  email: string;
  role: 'admin' | 'operador' | 'visualizador';
}

/** Interface de credenciais de login */
export interface LoginCredentials {
  email: string;
  senha: string;
}

/** Interface de resposta de login da API */
export interface LoginResponse {
  access_token: string;
  user: AuthUser;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  /** Signal reativo com o usuário autenticado (null se não logado) */
  readonly currentUser = signal<AuthUser | null>(null);

  /** Signal reativo com o estado de carregamento da autenticação */
  readonly loading = signal<boolean>(false);

  /** Signal reativo com erro de autenticação */
  readonly error = signal<string | null>(null);

  /** Computed: verifica se o usuário está autenticado */
  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  /** Computed: nome do usuário logado */
  readonly userName = computed(() => this.currentUser()?.nome || '');

  constructor(
    private readonly api: ApiService,
    private readonly router: Router
  ) {
    // Tenta restaurar sessão do localStorage ao inicializar
    this.restoreSession();
  }

  /**
   * Realiza login do usuário na FastAPI.
   * Em modo de desenvolvimento, utiliza mock se a API não estiver disponível.
   * @param credentials - Email e senha do usuário
   */
  login(credentials: LoginCredentials): Observable<LoginResponse> {
    this.loading.set(true);
    this.error.set(null);

    // Mock de login para desenvolvimento (simula resposta da FastAPI)
    // TODO: Substituir pelo endpoint real quando a FastAPI estiver configurada
    const mockResponse: LoginResponse = {
      access_token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: '1',
        nome: 'Operador Jurídico',
        email: credentials.email,
        role: 'admin'
      }
    };

    return of(mockResponse).pipe(
      delay(800), // Simula latência da API
      tap({
        next: (response: LoginResponse) => {
          localStorage.setItem('access_token', response.access_token);
          localStorage.setItem('auth_user', JSON.stringify(response.user));
          this.currentUser.set(response.user);
          this.loading.set(false);
          this.router.navigate(['/dashboard']);
        },
        error: (err: { message?: string }) => {
          this.error.set(err.message || 'Erro ao realizar login');
          this.loading.set(false);
        }
      })
    );

    // Quando a FastAPI estiver pronta, usar:
    // return this.api.post<LoginResponse>('/auth/login', credentials).pipe(...)
  }

  /**
   * Realiza logout do usuário.
   * Limpa token, estado do Signal e redireciona para login.
   */
  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('auth_user');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  /**
   * Restaura sessão a partir do localStorage (se existir token válido).
   */
  private restoreSession(): void {
    const token = localStorage.getItem('access_token');
    const userJson = localStorage.getItem('auth_user');

    if (token && userJson) {
      try {
        const user: AuthUser = JSON.parse(userJson);
        this.currentUser.set(user);
      } catch {
        this.logout();
      }
    }
  }

  /**
   * Verifica se há um token válido armazenado.
   */
  hasToken(): boolean {
    return !!localStorage.getItem('access_token');
  }
}
