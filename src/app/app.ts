/**
 * @ComponentPurpose Componente raiz da aplicação Angular.
 * @DataFlow Renderiza o Router Outlet principal que carrega o MainLayoutComponent.
 * @StylePalette Sem estilos próprios — delegados ao MainLayoutComponent.
 */
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>',
  styles: [':host { display: block; height: 100%; }']
})
export class AppComponent {}
