import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { TokenStorageService } from '../../../core/services/token-storage.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;
  isAdmin = false;

  constructor(
    private authSvc: AuthService,
    private tokenStorage: TokenStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Verificamos el estado inicial
    this.checkStatus();
    
    // Aquí podrías suscribirte a un observable en el AuthService 
    // para cambios en tiempo real si lo deseas.
  }

  checkStatus(): void {
    this.isLoggedIn = this.authSvc.isAuthenticated();
    // Para el RBAC: suponiendo que guardamos el rol en el token
    // Por ahora lo dejamos manual, luego lo extraeremos del JWT
    this.isAdmin = false; 
  }

  onLogout(): void {
    this.authSvc.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }
}