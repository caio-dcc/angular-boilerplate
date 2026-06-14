/**
 * @ComponentPurpose Botão reutilizável de WhatsApp para abertura de conversa.
 * @DataFlow Recebe telefone via input() signal. Ao clicar, abre o WhatsApp Web/App
 *           com o número fornecido. Pode também emitir evento via output() para
 *           tratamento customizado pelo componente pai.
 * @StylePalette Verde WhatsApp (#25D366) botão
 */
import { Component } from '@angular/core';
import { input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatTooltipModule],
  template: `
    <button mat-icon-button
            class="whatsapp-button"
            [matTooltip]="tooltip()"
            (click)="onClick()"
            id="shared-whatsapp-btn">
      <mat-icon class="whatsapp-icon">chat</mat-icon>
    </button>
  `,
  styles: [`
    .whatsapp-button {
      .whatsapp-icon {
        color: #25D366;
        transition: transform 0.2s ease, color 0.2s ease;
      }

      &:hover .whatsapp-icon {
        transform: scale(1.2);
        color: #128C7E;
      }
    }
  `]
})
export class WhatsappButtonComponent {
  /** Número de telefone para abrir no WhatsApp */
  readonly telefone = input<string>('');

  /** Texto do tooltip */
  readonly tooltip = input<string>('Enviar via WhatsApp');

  /** Evento emitido ao clicar — permite tratamento customizado pelo pai */
  readonly clicked = output<string>();

  onClick(): void {
    const tel = this.telefone().replace(/\D/g, '');
    if (tel) {
      window.open(`https://wa.me/55${tel}`, '_blank');
    }
    this.clicked.emit(this.telefone());
  }
}
