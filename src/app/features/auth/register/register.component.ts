import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

// Validador para evitar que el campo tenga solo espacios en blanco
export function noWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  const isWhitespace = (control.value || '').trim().length === 0;
  return !isWhitespace ? null : { 'whitespace': true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  form: FormGroup;
  loading = signal(false);
  errorMsg = signal<string | null>(null);
  successMsg = signal<string | null>(null);
  
  // Signal para alternar visibilidad de contraseña
  showPassword = signal(false);

  constructor(
    private fb: FormBuilder,
    private authSvc: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, noWhitespaceValidator, Validators.minLength(2)]],
      lastName: ['', [Validators.required, noWhitespaceValidator, Validators.minLength(2)]],
      username: ['', [Validators.required, noWhitespaceValidator, Validators.minLength(4)]],
      password: ['', [
        Validators.required,
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
      ]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    return password && confirmPassword && password.value !== confirmPassword.value 
      ? { passwordMismatch: true } : null;
  }

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  // --- GETTERS PARA LA VISTA ---
  get passwordValue() { return this.form.get('password')?.value || ''; }
  hasUpperCase() { return /[A-Z]/.test(this.passwordValue); }
  hasNumber() { return /[0-9]/.test(this.passwordValue); }
  hasSpecialChar() { return /[^A-Za-z0-9]/.test(this.passwordValue); }
  hasMinLength() { return this.passwordValue.length >= 8; }

  getPasswordStrength() {
    const pass = this.passwordValue;
    if (!pass) return { width: '0%', color: 'gray', label: '' };
    let strength = 0;
    if (this.hasMinLength()) strength += 25;
    if (this.hasUpperCase()) strength += 25;
    if (this.hasNumber()) strength += 25;
    if (this.hasSpecialChar()) strength += 25;

    if (strength <= 25) return { width: '25%', color: 'danger', label: 'Débil' };
    if (strength <= 50) return { width: '50%', color: 'warning', label: 'Media' };
    if (strength <= 75) return { width: '75%', color: 'info', label: 'Fuerte' };
    return { width: '100%', color: 'success', label: 'Muy Segura' };
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMsg.set(null);

    // Sanitización proactiva: trim de strings para evitar SQL Injection básico por espacios
    const rawValues = this.form.value;
    const userData = {
      name: rawValues.name.trim(),
      lastName: rawValues.lastName.trim(),
      username: rawValues.username.trim().toLowerCase(),
      password: rawValues.password // La contraseña no se trimmea para no alterar el secreto
    };

    this.authSvc.register(userData).subscribe({
      next: () => {
        this.successMsg.set('¡Cuenta creada con éxito! Redirigiendo...');
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err.error?.message || 'Error al conectar con el servidor');
      }
    });
  }
}