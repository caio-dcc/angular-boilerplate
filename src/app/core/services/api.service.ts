/**
 * @ComponentPurpose Service base HTTP genérico para comunicação com a FastAPI.
 * @DataFlow Injeta HttpClient e fornece métodos tipados (get, post, put, delete)
 *           que adicionam automaticamente o prefixo da apiBaseUrl do environment.
 * @Security Todas as requisições passam pelos interceptors configurados no app.config.ts.
 */
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  /**
   * Realiza requisição GET tipada.
   * @param endpoint - Caminho relativo do endpoint (ex: '/processos')
   * @param params - Parâmetros de query opcionais
   */
  get<T>(endpoint: string, params?: Record<string, string | number>): Observable<T> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        httpParams = httpParams.set(key, String(value));
      });
    }
    return this.http.get<T>(`${this.baseUrl}${endpoint}`, { params: httpParams });
  }

  /**
   * Realiza requisição POST tipada.
   * @param endpoint - Caminho relativo do endpoint
   * @param body - Corpo da requisição
   */
  post<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}${endpoint}`, body);
  }

  /**
   * Realiza requisição PUT tipada.
   * @param endpoint - Caminho relativo do endpoint
   * @param body - Corpo da requisição
   */
  put<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}${endpoint}`, body);
  }

  /**
   * Realiza requisição DELETE tipada.
   * @param endpoint - Caminho relativo do endpoint
   */
  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}${endpoint}`);
  }
}
