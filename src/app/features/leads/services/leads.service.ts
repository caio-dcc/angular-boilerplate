/**
 * @ComponentPurpose Service de Leads que encapsula todas as chamadas à API de processos.
 * @DataFlow Estende ApiService para realizar GET paginado em /processos.
 *           Mantém cache reativo via Signals para o componente Smart consumir.
 * @Security Todas as requisições passam pelo AuthInterceptor e ErrorInterceptor.
 */
import { Injectable, signal, computed } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import {
  Processo,
  ProcessoResponse,
  ProcessoFilter
} from '../models/processo.model';

@Injectable({
  providedIn: 'root'
})
export class LeadsService {
  /** Signal reativo com a lista de processos carregados */
  readonly processos = signal<Processo[]>([]);

  /** Signal reativo com o total de registros disponíveis na API */
  readonly totalRegistros = signal<number>(0);

  /** Signal reativo indicando se uma requisição está em andamento */
  readonly carregando = signal<boolean>(false);

  /** Signal reativo indicando erro na última requisição */
  readonly erro = signal<string | null>(null);

  /** Computed: quantidade de processos carregados atualmente */
  readonly quantidadeCarregada = computed(() => this.processos().length);

  constructor(private readonly api: ApiService) {}

  /**
   * Busca processos recentes na API FastAPI com filtros e paginação.
   * Atualiza os Signals internos com o resultado.
   * @param filter - Filtros de tipo de processo, página e tamanho da página.
   * @returns Observable da resposta paginada da API
   */
  getProcessosRecentes(filter: ProcessoFilter): Observable<ProcessoResponse> {
    this.carregando.set(true);
    this.erro.set(null);

    const params: Record<string, string | number> = {
      page: filter.page,
      pageSize: filter.pageSize
    };

    if (filter.tipoProcesso) {
      params['tipoProcesso'] = filter.tipoProcesso;
    }

    return this.api.get<ProcessoResponse>('/processos', params).pipe(
      tap({
        next: (response: ProcessoResponse) => {
          this.processos.set(response.items);
          this.totalRegistros.set(response.total);
          this.carregando.set(false);
        },
        error: (err: { message?: string }) => {
          this.erro.set(err.message || 'Erro ao buscar processos');
          this.carregando.set(false);
        }
      })
    );
  }
}
