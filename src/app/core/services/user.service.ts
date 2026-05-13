import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

// Interfaz centralizada para el manejo de usuarios en Guanajuato
export interface User {
  id: number;
  username: string;
  role: 'ADMIN' | 'USER';
  createdAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // La base suele ser http://localhost:3000/api
  private baseUrl = environment.apiUrl; 

  constructor(private http: HttpClient) {}

  // ==========================================
  // 🛡️ SECCIÓN 1: PERFIL PERSONAL (User & Admin)
  // ==========================================

  /**
   * Obtiene los datos del usuario que tiene la sesión iniciada.
   * El backend identifica al usuario por el token JWT.
   */
  getProfile(): Observable<User> {
    // Usualmente en tu backend está en Auth o User
    return this.http.get<User>(`${this.baseUrl}/auth/me`);
  }

  /**
   * Permite al usuario cambiar su propia contraseña.
   * Requiere la clave actual por seguridad.
   */
  changeMyPassword(oldPassword: string, newPassword: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/user/password`, { 
      oldPassword, 
      newPassword 
    });
  }


  // ==========================================
  // 🔑 SECCIÓN 2: ADMINISTRACIÓN (Solo Admins)
  // ==========================================

  /**
   * Lista todos los usuarios registrados en el sistema.
   */
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/admin/users`);
  }

  /**
   * Elimina un usuario de forma permanente.
   * (El backend impide que un admin borre a otro).
   */
  deleteUser(userId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/admin/users/${userId}`);
  }

  /**
   * Reseteo forzado de contraseña realizado por un Administrador.
   */
  adminUpdatePassword(userId: number, password: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/admin/users/${userId}/password`, { 
      password 
    });
  }


  // ==========================================
  // 📊 SECCIÓN 3: AUDITORÍA Y CONTROL
  // ==========================================

  /**
   * Obtiene el historial de acciones del sistema (MACM Audit).
   */
  getAuditLogs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/audit`);
  }
}