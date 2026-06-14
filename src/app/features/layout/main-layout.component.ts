/**
 * @ComponentPurpose Layout principal da aplicação com Sidebar fixa e Router Outlet dinâmico.
 * @DataFlow Smart Component que gerencia a navegação via Router. Sidebar à esquerda
 *           (Marrom #4E342E) com botões de navegação (Amarelo #FBC02D), conteúdo à direita.
 *           Exibe nome do usuário logado e botão de logout via AuthService.
 * @StylePalette Marrom (#4E342E) sidebar | Amarelo (#FBC02D) botões/ícones | Branco (#FFF) conteúdo
 */
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  constructor(readonly authService: AuthService) {}

  /** Realiza logout do usuário */
  onLogout(): void {
    this.authService.logout();
  }
}
