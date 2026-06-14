/**
 * @ComponentPurpose Smart Component que gerencia o estado da listagem de leads/processos.
 * @DataFlow Injeta LeadsService e FormBuilder. Gerencia filtros via FormGroup reativo,
 *           invoca getProcessosRecentes() para buscar dados da FastAPI, e distribui
 *           dados para os Dumb Components filhos (LeadsTable, LeadsFilter) via Signals.
 * @StylePalette Marrom (#4E342E) títulos | Amarelo (#FBC02D) ações | Branco (#FFF) fundo
 */
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { PageEvent } from '@angular/material/paginator';
import { LeadsService } from '../services/leads.service';
import { LeadsTableComponent } from '../components/leads-table/leads-table.component';
import { LeadsFilterComponent } from '../components/leads-filter/leads-filter.component';
import { Processo, ProcessoFilter } from '../models/processo.model';

@Component({
  selector: 'app-leads-list',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatIconModule,
    LeadsTableComponent,
    LeadsFilterComponent
  ],
  templateUrl: './leads-list.component.html',
  styleUrl: './leads-list.component.scss'
})
export class LeadsListComponent implements OnInit {
  /** Signal reativo com a lista de processos carregados */
  readonly processosSignal = signal<Processo[]>([]);

  /** Signal reativo com o total de registros */
  readonly totalSignal = signal<number>(0);

  /** Signal reativo indicando carregamento */
  readonly carregandoSignal = signal<boolean>(false);

  /** Página atual (0-indexed) */
  readonly pageIndex = signal<number>(0);

  /** Tamanho da página atual */
  readonly pageSize = signal<number>(10);

  /** FormGroup reativo para filtros — criado via FormBuilder */
  filterForm!: FormGroup;

  constructor(
    private readonly leadsService: LeadsService,
    private readonly fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      tipoProcesso: [''],
      page: [1],
      pageSize: [10]
    });

    // Carrega os dados iniciais
    this.getProcessosRecentes();
  }

  /**
   * Busca processos recentes na API FastAPI.
   * Atualiza os Signals internos com a resposta.
   * É chamado pelo botão "Atualizar" e ao mudar de página/filtro.
   */
  getProcessosRecentes(): void {
    this.carregandoSignal.set(true);

    const filter: ProcessoFilter = {
      tipoProcesso: this.filterForm.get('tipoProcesso')?.value || '',
      page: this.pageIndex() + 1, // API usa 1-indexed
      pageSize: this.pageSize()
    };

    this.leadsService.getProcessosRecentes(filter).subscribe({
      next: (response) => {
        this.processosSignal.set(response.items);
        this.totalSignal.set(response.total);
        this.carregandoSignal.set(false);
      },
      error: () => {
        this.carregandoSignal.set(false);
      }
    });
  }

  /**
   * Handler para mudança de página no paginator.
   * Atualiza Signals de paginação e re-busca dados.
   */
  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.getProcessosRecentes();
  }

  /**
   * Handler para mudança de filtro.
   * Reseta para a primeira página e re-busca dados.
   */
  onFilterChange(filter: ProcessoFilter): void {
    this.pageIndex.set(0);
    this.getProcessosRecentes();
  }

  /**
   * Handler para o botão Atualizar.
   * Re-faz o request à API com os filtros/paginação atuais.
   */
  onRefresh(): void {
    this.getProcessosRecentes();
  }

  /**
   * Handler para clique no botão WhatsApp de um processo.
   * Abre o link do WhatsApp Web com o número de telefone do processo.
   */
  onWhatsappClick(processo: Processo): void {
    const telefone = processo.telefone?.replace(/\D/g, '') || '';
    if (telefone) {
      window.open(`https://wa.me/55${telefone}`, '_blank');
    } else {
      // Se não há telefone, abre WhatsApp com mensagem padrão sobre o processo
      const mensagem = encodeURIComponent(
        `Olá! Gostaria de falar sobre o processo ${processo.numeroProcesso} (${processo.tipoProcesso}).`
      );
      window.open(`https://wa.me/?text=${mensagem}`, '_blank');
    }
  }
}
