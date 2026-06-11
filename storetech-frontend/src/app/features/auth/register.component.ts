import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="form-card">
      <h2>Crear cuenta</h2>
      <p class="subtle-text" style="text-align:center; margin-bottom: 1.5rem;">
        Regístrate para comprar y gestionar tus pedidos
      </p>

      <div *ngIf="errorMessage" class="message message-error">{{ errorMessage }}</div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <input type="text" formControlName="nombres" placeholder="Nombres" />
        </div>

        <div class="form-group">
          <input type="text" formControlName="apellidos" placeholder="Apellidos" />
        </div>

        <div class="form-group">
          <input type="email" formControlName="email" placeholder="Correo electrónico" />
        </div>

        <div class="form-group">
          <input type="password" formControlName="password" placeholder="Contraseña" />
        </div>

        <button type="submit" class="btn-primary" style="width:100%;">Registrarme</button>
      </form>

      <p class="subtle-text" style="text-align:center; margin-top: 1rem;">
        ¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a>
      </p>
    </div>
  `
})
export class RegisterComponent {
  form: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.authService.register(this.form.value).subscribe({
      next: () => {
        this.authService.getPerfil().subscribe({
          next: () => this.router.navigate(['/perfil']),
          error: () => this.router.navigate(['/perfil'])
        });
      },
      error: (error) => {
        this.errorMessage = error?.error?.message || 'Error al registrarse';
      }
    });
  }
}