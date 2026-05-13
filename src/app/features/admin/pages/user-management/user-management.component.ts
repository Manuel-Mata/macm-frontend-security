import { Component, OnInit, signal, computed, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../../../core/services/user.service';
import { SecurePasswordDirective } from '../../../../shared/directives/secure-password.directive';

// Actualizamos la interfaz localmente o en tu archivo de tipos
// He añadido name y lastName que te faltaban
export interface UserExt extends User {
  name?: string;
  lastName?: string;
}

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule, SecurePasswordDirective],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
  users = signal<UserExt[]>([]);
  filterRole = signal<'ALL' | 'ADMIN' | 'USER'>('ALL');
  loading = signal<boolean>(false);

  selectedUser = signal<UserExt | null>(null);
  newPassword = signal<string>('');

  filteredUsers = computed(() => {
    const filter = this.filterRole();
    if (filter === 'ALL') return this.users();
    return this.users().filter(u => u.role === filter);
  });

  // Inyectamos PLATFORM_ID para que isPlatformBrowser funcione correctamente
  constructor(
    private userSvc: UserService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading.set(true);
    this.userSvc.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  setFilter(role: 'ALL' | 'ADMIN' | 'USER') {
    this.filterRole.set(role);
  }

  openResetModal(user: UserExt) {
    this.selectedUser.set(user);
    this.newPassword.set('');
  }

  confirmPasswordReset() {
    const user = this.selectedUser();
    const password = this.newPassword();

    if (user && password) {
      this.userSvc.adminUpdatePassword(user.id, password).subscribe({
        next: () => {
          alert(`ÉXITO: La contraseña de ${user.username} ha sido actualizada.`);
          this.selectedUser.set(null);
        },
        error: (err) => alert('Error: ' + err.error.message)
      });
    }
  }

  deleteUser(user: UserExt) {
    if (user.role === 'ADMIN') {
      alert('Seguridad MACM: No se puede eliminar a un Administrador.');
      return;
    }

    if (confirm(`¿Estás seguro de que deseas eliminar permanentemente a ${user.username}?`)) {
      this.userSvc.deleteUser(user.id).subscribe({
        next: () => {
          this.users.update(prev => prev.filter(u => u.id !== user.id));
        },
        error: (err) => alert('Error al eliminar: ' + err.error.message)
      });
    }
  }

  canEditOrDelete(user: UserExt): boolean {
    return user.role !== 'ADMIN';
  }

  openDetailsModal(user: UserExt) {
    this.selectedUser.set(user);
    // Corregido: isPlatformBrowser es una función que recibe el platformId
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        const el = document.getElementById('userDetailsModal');
        const bs = (window as any).bootstrap;
        if (el && bs) {
          const modal = new bs.Modal(el);
          modal.show();
        }
      }, 0);
    }
  }
}