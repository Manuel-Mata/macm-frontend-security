// src/app/features/admin/pages/profile/profile.component.ts

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../../../core/services/user.service';
import { SecurePasswordDirective } from '../../../../shared/directives/secure-password.directive';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, SecurePasswordDirective],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  // Signal para mostrar datos (Id, Username, Rol)
  user = signal<User | null>(null);
  
  // Variables estándar para el formulario (Evita errores con ngModel)
  oldPassword = '';
  newPassword = '';
  confirmPassword = '';
  
  loading = signal(false);
  message = signal({ text: '', type: '' });

  constructor(private userSvc: UserService) {}

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.userSvc.getProfile().subscribe({
      next: (data) => {
        console.log('Perfil MACM cargado:', data);
        this.user.set(data);
      },
      error: (err) => {
        console.error('Error al cargar perfil:', err);
        this.message.set({ text: 'Error de conexión con el servidor', type: 'danger' });
      }
    });
  }

  onUpdatePassword() {
    if (this.newPassword !== this.confirmPassword) {
      this.message.set({ text: 'Las nuevas contraseñas no coinciden', type: 'danger' });
      return;
    }

    this.loading.set(true);
    this.userSvc.changeMyPassword(this.oldPassword, this.newPassword).subscribe({
      next: () => {
        this.message.set({ text: '¡Seguridad actualizada con éxito!', type: 'success' });
        this.resetForm();
        this.loading.set(false);
      },
      error: (err) => {
        this.message.set({ text: err.error.message || 'Contraseña actual incorrecta', type: 'danger' });
        this.loading.set(false);
      }
    });
  }

  private resetForm() { 
    this.oldPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
  }
}