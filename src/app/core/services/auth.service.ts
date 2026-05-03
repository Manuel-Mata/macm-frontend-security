import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { TokenStorageService } from './token-storage.service';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(
    private http: HttpClient,
    private tokenStorage: TokenStorageService
  ) {}

  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData);
  }

  login(credentials: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => {
        if (res.access_token && res.refresh_token) {
          this.tokenStorage.setAccessToken(res.access_token);
          this.tokenStorage.setRefreshToken(res.refresh_token);
        }
      })
    );
  }

  isAuthenticated(): boolean {
    return !!this.tokenStorage.getRefreshToken();
  }

  logout() {
    this.tokenStorage.clear();
  }
}