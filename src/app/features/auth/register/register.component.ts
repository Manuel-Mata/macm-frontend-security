import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  form: FormGroup;
  
  // Usamos Signals para los estados de la interfaz (Loading y Mensajes)
  loading = signal(false);
  errorMsg = signal<string | null>(null);
  successMsg = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private authSvc: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]], // Agregado para tu API
      username: ['', [Validators.required, Validators.minLength(4)]], // Cambiado email por username
      password: ['', [
        Validators.required,
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
      ]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  // Validador personalizado para confirmar contraseña
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    return password && confirmPassword && password.value !== confirmPassword.value 
      ? { passwordMismatch: true } : null;
  }

  getPasswordStrength() {
    const pass = this.form.get('password')?.value || '';
    if (!pass) return { width: '0%', color: 'gray', label: '' };
    
    let strength = 0;
    if (pass.length >= 8) strength += 25;
    if (/[A-Z]/.test(pass)) strength += 25;
    if (/[0-9]/.test(pass)) strength += 25;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 25;

    if (strength <= 25) return { width: '25%', color: 'danger', label: 'Débil' };
    if (strength <= 50) return { width: '50%', color: 'warning', label: 'Media' };
    if (strength <= 75) return { width: '75%', color: 'info', label: 'Fuerte' };
    return { width: '100%', color: 'success', label: 'Muy Segura' };
  }

  get passwordValue() {
    return this.form.get('password')?.value || '';
  }

  // Métodos de validación para la vista
  hasUpperCase(): boolean {
    return /[A-Z]/.test(this.passwordValue);
  }

  hasNumber(): boolean {
    return /[0-9]/.test(this.passwordValue);
  }

  hasSpecialChar(): boolean {
    return /[^A-Za-z0-9]/.test(this.passwordValue);
  }

  hasMinLength(): boolean {
    return this.passwordValue.length >= 8;
  }
  
  submit() {
    if (this.form.invalid) return;

    this.loading.set(true);
    this.errorMsg.set(null);

    // Eliminamos confirmPassword antes de enviar a la API
    const { confirmPassword, ...userData } = this.form.value;

    this.authSvc.register(userData).subscribe({
      next: () => {
        this.successMsg.set('Cuenta creada con éxito. Redirigiendo...');
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err.error?.message || 'Error al conectar con el servidor');
      }
    });
  }
}