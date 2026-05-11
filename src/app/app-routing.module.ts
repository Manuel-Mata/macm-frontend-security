import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { HomeComponent } from './features/home/home.component';

const routes: Routes = [
  // 1. RUTAS PÚBLICAS (Acceso libre)
  { path: 'home', component: HomeComponent },
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) 
  },

  // 2. RUTAS DE USUARIO (Requieren estar logueado)
  { 
    path: 'dashboard', 
    canActivate: [authGuard], 
    loadComponent: () => import('./features/dashboard/pages/todo-home/todo-home.component').then(m => m.TodoHomeComponent) 
  },

  // 3. RUTAS DE ADMINISTRADOR (Requieren rol ADMIN)
  { 
    path: 'admin', 
    canActivate: [adminGuard], 
    loadComponent: () => import('./features/admin/admin.component').then(m => m.AdminComponent) 
  },
  { 
    path: 'audit-log', 
    canActivate: [adminGuard], 
    loadComponent: () => import('./features/audit-log/audit-log.component').then(m => m.AuditLogComponent) 
  },

  // 4. MANEJO DE REDIRECCIONES (Solo una de cada una)
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // Página de aterrizaje inicial
  { path: '**', redirectTo: 'home' } // Comodín para rutas no encontradas
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }