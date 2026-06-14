/**
 * @ComponentPurpose Componente Dumb de filtros para processos/leads.
 * @DataFlow Recebe FormGroup via input() signal do Smart Component pai.
 *           Emite evento filterChange via output() signal quando o usuário altera filtros.
 *           Sem side-effects — apenas apresentação e emissão de eventos.
 * @StylePalette Marrom (#4E342E) labels | Amarelo (#FBC02D) botão buscar
 */
import { Component } from '@angular/core';
import { input, output } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProcessoFilter, TIPOS_PROCESSO } from '../../models/processo.model';

@Component({
  selector: 'app-leads-filter',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './leads-filter.component.html',
  styleUrl: './leads-filter.component.scss'
})
export class LeadsFilterComponent {
  /** FormGroup passado pelo Smart Component pai */
  readonly filterForm = input.required<FormGroup>();

  /** Evento emitido quando o filtro é aplicado */
  readonly filterChange = output<ProcessoFilter>();

  /** Evento emitido ao clicar no botão Atualizar */
  readonly refreshClick = output<void>();

  /** Opções de tipo de processo para o select */
  readonly tiposProcesso = TIPOS_PROCESSO;

  /** Aplica os filtros emitindo o evento */
  onFilterChange(): void {
    const form = this.filterForm();
    if (form) {
      this.filterChange.emit(form.value as ProcessoFilter);
    }
  }

  /** Emite evento de atualização */
  onRefreshClick(): void {
    this.refreshClick.emit();
  }
}
