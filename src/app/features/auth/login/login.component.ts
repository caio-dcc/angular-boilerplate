/**
 * @ComponentPurpose Tela de login da aplicação — primeira tela exibida ao usuário.
 * @DataFlow Utiliza FormBuilder para criar formulário reativo de login (email + senha).
 *           Submete credenciais ao AuthService que autentica na FastAPI.
 *           Após login bem-sucedido, redireciona para /dashboard.
 * @StylePalette Marrom (#4E342E) card/título | Amarelo (#FBC02D) botão login | Branco (#FFF) fundo
 */
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  /** FormGroup reativo para o formulário de login */
  loginForm!: FormGroup;

  /** Controla visibilidade da senha */
  hidePassword = true;

  constructor(
    private readonly fb: FormBuilder,
    readonly authService: AuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    // Se já estiver autenticado, redireciona para dashboard
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  /** Submete o formulário de login */
  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe();
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  /** Helper para acessar erros de campo */
  getErrorMessage(field: string): string {
    const control = this.loginForm.get(field);
    if (control?.hasError('required')) return 'Campo obrigatório';
    if (control?.hasError('email')) return 'E-mail inválido';
    if (control?.hasError('minlength')) return 'Mínimo de 6 caracteres';
    return '';
  }
}
