import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';

export const authGuard: CanActivateFn = (route, state) => {
  const tokenService = inject(TokenStorageService);
  const router = inject(Router);

  // Si tiene un Refresh Token (que vive en sessionStorage), asumimos que hay sesión
  if (tokenService.getRefreshToken()) {
    return true;
  }

  // Si no hay sesión, lo mandamos al login
  router.navigate(['/login']);
  return false;
};