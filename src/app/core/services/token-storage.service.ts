import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private accessToken: string | null = null;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    // Verificamos si estamos en el navegador
    this.isBrowser = isPlatformBrowser(platformId);
  }

  setAccessToken(token: string): void {
    this.accessToken = token;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  setRefreshToken(token: string): void {
    if (this.isBrowser) {
      sessionStorage.setItem('refresh_token', token);
    }
  }

  getRefreshToken(): string | null {
    if (this.isBrowser) {
      return sessionStorage.getItem('refresh_token');
    }
    return null;
  }

  clear(): void {
    this.accessToken = null;
    if (this.isBrowser) {
      sessionStorage.clear();
    }
  }
}