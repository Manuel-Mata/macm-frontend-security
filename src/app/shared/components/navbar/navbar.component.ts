import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  // Inyectamos el servicio como PUBLIC para que el HTML use sus señales (Signals)
  constructor(
    public authSvc: AuthService, 
    private router: Router
  ) {}

  onLogout(): void {
    this.authSvc.logout();
    this.router.navigate(['/login']);
  }
}