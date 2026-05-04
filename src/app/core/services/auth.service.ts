import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { TokenStorageService } from './token-storage.service';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

// Definimos la estructura del usuario dentro del token
export interface UserPayload {
  sub: number;
  username: string;
  role: 'USER' | 'ADMIN';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  currentUser = signal<UserPayload | null>(null);

  constructor(
    private http: HttpClient,
    private tokenStorage: TokenStorageService
  ) {
    this.tryRestoreSession();
  }

  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData);
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => {
        if (res.access_token && res.refresh_token) {
          this.tokenStorage.setAccessToken(res.access_token);
          this.tokenStorage.setRefreshToken(res.refresh_token);
          this.decodeAndSetUser(res.access_token);
        }
      })
    );
  }

  isAdmin(): boolean {
    return this.currentUser()?.role === 'ADMIN';
  }

  isAuthenticated(): boolean {
    return !!this.tokenStorage.getRefreshToken();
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

  private tryRestoreSession(): void {
    const token = this.tokenStorage.getAccessToken();
    if (token) {
      this.decodeAndSetUser(token);
    }
  }

  logout(): void {
    this.tokenStorage.clear();
    this.currentUser.set(null); 
  }
}