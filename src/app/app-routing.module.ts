import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard'; // Importamos el nuevo portero

const routes: Routes = [
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) 
  },
  { 
    path: 'dashboard', 
    canActivate: [authGuard], 
    loadComponent: () => import('./features/dashboard/pages/todo-home/todo-home.component').then(m => m.TodoHomeComponent) 
  },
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
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }