/**
 * @ComponentPurpose Dashboard principal exibido após login — visão geral do sistema.
 * @DataFlow Smart Component que agrega dados dos Services (LeadsService, AuthService).
 *           Exibe cards com métricas resumidas e atalhos para funcionalidades.
 * @StylePalette Marrom (#4E342E) títulos/cards | Amarelo (#FBC02D) ícones/destaques | Branco (#FFF) fundo
 */
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  /** Cards de métricas do dashboard */
  readonly metricas = signal<MetricaCard[]>([]);

  constructor(readonly authService: AuthService) {}

  ngOnInit(): void {
    this.metricas.set([
      {
        titulo: 'Total de Leads',
        valor: '—',
        icone: 'people',
        cor: 'primary',
        descricao: 'Processos disponíveis para captação',
        rota: '/leads'
      },
      {
        titulo: 'Cível',
        valor: '—',
        icone: 'account_balance',
        cor: 'info',
        descricao: 'Processos cíveis identificados',
        rota: '/leads'
      },
      {
        titulo: 'Tributário',
        valor: '—',
        icone: 'payments',
        cor: 'success',
        descricao: 'Processos tributários identificados',
        rota: '/leads'
      },
      {
        titulo: 'Busca e Apreensão',
        valor: '—',
        icone: 'search',
        cor: 'warning',
        descricao: 'Processos de busca e apreensão',
        rota: '/leads'
      },
      {
        titulo: 'Juros Abusivos',
        valor: '—',
        icone: 'trending_up',
        cor: 'danger',
        descricao: 'Processos de juros abusivos',
        rota: '/leads'
      },
      {
        titulo: 'WhatsApp Enviados',
        valor: '—',
        icone: 'chat',
        cor: 'whatsapp',
        descricao: 'Mensagens disparadas hoje',
        rota: '/leads'
      }
    ]);
  }
}

/** Interface para os cards de métrica */
interface MetricaCard {
  titulo: string;
  valor: string;
  icone: string;
  cor: string;
  descricao: string;
  rota: string;
}
