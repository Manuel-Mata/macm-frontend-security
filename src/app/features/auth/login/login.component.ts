import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AlertService } from '../../../core/services/alert.service';

export function noWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  const isWhitespace = (control.value || '').trim().length === 0;
  return !isWhitespace ? null : { 'whitespace': true };
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = signal(false); 
  showPassword = signal(false);
  errorMessage = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private authSvc: AuthService,
    private alertSvc: AlertService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      // Validación estricta: requerido, sin espacios y longitud mínima
      username: ['', [Validators.required, noWhitespaceValidator, Validators.minLength(4)]],
      password: ['', [Validators.required]]
    });
  }

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  onLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    // --- BLINDAJE Y SANITIZACIÓN ---
    // Trimmeamos el usuario para evitar inyecciones por espacios o errores de teclado
    const credentials = {
      username: this.loginForm.value.username.trim().toLowerCase(),
      password: this.loginForm.value.password // La contraseña no se toca
    };

    this.authSvc.login(credentials).subscribe({
      next: () => {
        this.alertSvc.success('Bienvenido de nuevo');
        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        this.loading.set(false);
        let msg = 'Ocurrió un error inesperado';
        if (err.status === 401) {
          msg = err.error?.message || 'Credenciales no autorizadas';
        } else if (err.status === 404) {
          msg = 'El servidor de autenticación no está disponible';
        } else if (err.status === 0) {
          msg = 'No hay conexión con el servidor (CORS o Red)';
        }

        this.errorMessage.set(msg);
        this.alertSvc.error(err.error?.message || 'Acceso denegado. Verifica tus credenciales.');
      }
    });
  }
}