/**
 * @ComponentPurpose Componente Dumb de tabela de leads com paginação Angular Material.
 * @DataFlow Recebe lista de Processo[] via input() signal. Emite eventos de paginação
 *           (pageChange) e clique no WhatsApp (whatsappClick) via output() signal.
 *           Nenhum side-effect — toda lógica de negócio fica no Smart Component pai.
 * @StylePalette Marrom (#4E342E) cabeçalho tabela | Amarelo (#FBC02D) destaques | Verde (#25D366) WhatsApp
 */
import { Component, computed, effect } from '@angular/core';
import { input, output } from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { DatePipe } from '@angular/common';
import { Processo } from '../../models/processo.model';

@Component({
  selector: 'app-leads-table',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatChipsModule,
    DatePipe
  ],
  templateUrl: './leads-table.component.html',
  styleUrl: './leads-table.component.scss'
})
export class LeadsTableComponent {
  /** Dados de processos recebidos do Smart Component pai */
  readonly processos = input<Processo[]>([]);

  /** Total de registros para o paginator */
  readonly total = input<number>(0);

  /** Tamanho da página atual */
  readonly pageSize = input<number>(10);

  /** Índice da página atual */
  readonly pageIndex = input<number>(0);

  /** Estado de carregamento */
  readonly carregando = input<boolean>(false);

  /** Evento emitido ao clicar no botão WhatsApp de um processo */
  readonly whatsappClick = output<Processo>();

  /** Evento emitido ao mudar de página no paginator */
  readonly pageChange = output<PageEvent>();

  /** Colunas exibidas na tabela */
  readonly displayedColumns: string[] = [
    'numeroProcesso',
    'tipoProcesso',
    'partes',
    'tribunal',
    'dataDistribuicao',
    'status',
    'acoes'
  ];

  /** DataSource reativo derivado do input signal */
  readonly dataSource = computed(() => {
    const ds = new MatTableDataSource<Processo>(this.processos());
    return ds;
  });

  /** Handler de clique no botão WhatsApp */
  onWhatsappClick(processo: Processo): void {
    this.whatsappClick.emit(processo);
  }

  /** Handler de mudança de página */
  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }

  /** Retorna a classe CSS para o chip de status */
  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Ativo': 'status-ativo',
      'Em andamento': 'status-andamento',
      'Suspenso': 'status-suspenso',
      'Arquivado': 'status-arquivado'
    };
    return map[status] || 'status-default';
  }

  /** Retorna o ícone para o tipo de processo */
  getTipoIcon(tipo: string): string {
    const map: Record<string, string> = {
      'Cível': 'account_balance',
      'Tributário': 'payments',
      'Busca e Apreensão': 'search',
      'Juros Abusivos': 'trending_up'
    };
    return map[tipo] || 'gavel';
  }
}
