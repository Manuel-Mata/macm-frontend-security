import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private accessToken: string | null = null;

  setAccessToken(token: string): void {
    this.accessToken = token;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  setRefreshToken(token: string): void {
    sessionStorage.setItem('refresh_token', token);
  }

  getRefreshToken(): string | null {
    return sessionStorage.getItem('refresh_token');
  }

  clear(): void {
    this.accessToken = null;
    sessionStorage.clear();
  }
}