import { Injectable, signal, computed, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { TokenStorageService } from './token-storage.service';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface UserPayload {
  sub: number;
  username: string;
  role: 'USER' | 'ADMIN';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  // Inicializamos en null/false para que el servidor (SSR) no explote
  currentUser = signal<UserPayload | null>(null);
  
  // Estas señales se actualizan solas cuando currentUser cambia
  isLoggedIn = computed(() => !!this.currentUser());
  userRole = computed(() => this.currentUser()?.role || null);
  isAdmin = computed(() => this.currentUser()?.role === 'ADMIN'); // <-- Esto arregla el error de isAdmin

  constructor(
    private http: HttpClient,
    private tokenStorage: TokenStorageService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.tryRestoreSession();
  }

  // Restaurar sesión solo si estamos en el navegador
  private tryRestoreSession(): void {
    if (isPlatformBrowser(this.platformId)) {
      const token = this.tokenStorage.getAccessToken();
      if (token) {
        this.decodeAndSetUser(token);
      }
    }
  }

  // Método que le faltaba a tu register.component.ts
  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData);
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => {
        if (res.access_token) {
          this.tokenStorage.setAccessToken(res.access_token);
          this.tokenStorage.setRefreshToken(res.refresh_token);
          this.decodeAndSetUser(res.access_token);
        }
      })
    );
  }

  private decodeAndSetUser(token: string): void {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      this.currentUser.set({
        sub: payload.sub,
        username: payload.username,
        role: payload.role
      });
    } catch {
      this.currentUser.set(null);
    }
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      this.tokenStorage.clear();
      this.currentUser.set(null);
    }
  }

  // Método de conveniencia para guards
  isAuthenticated(): boolean {
    return this.isLoggedIn();
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/me`);
  }
}