/**
 * @ComponentPurpose Botão reutilizável de Refresh/Atualizar.
 * @DataFlow Emite evento refreshClick via output() signal ao ser clicado.
 *           Sem side-effects — apenas emissão de evento para o componente pai tratar.
 * @StylePalette Amarelo (#FBC02D) botão
 */
import { Component } from '@angular/core';
import { input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-refresh-button',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatTooltipModule],
  template: `
    <button mat-raised-button
            class="refresh-button"
            [matTooltip]="tooltip()"
            (click)="onRefresh()"
            id="shared-refresh-btn">
      <mat-icon>refresh</mat-icon>
      {{ label() }}
    </button>
  `,
  styles: [`
    .refresh-button {
      background-color: #FBC02D !important;
      color: #4E342E !important;
      font-weight: 600;
      border-radius: 8px !important;
      transition: all 0.2s ease;

      mat-icon {
        margin-right: 4px;
      }

      &:hover {
        box-shadow: 0 2px 8px rgba(251, 192, 45, 0.4);
        transform: translateY(-1px);
      }
    }
  `]
})
export class RefreshButtonComponent {
  /** Label do botão */
  readonly label = input<string>('Atualizar');

  /** Texto do tooltip */
  readonly tooltip = input<string>('Atualizar dados');

  /** Evento emitido ao clicar */
  readonly refreshClick = output<void>();

  onRefresh(): void {
    this.refreshClick.emit();
  }
}
