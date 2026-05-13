import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditLogComponent } from '../audit-log/audit-log.component';
import { UserManagementComponent } from '../user-management/user-management.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, AuditLogComponent, UserManagementComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  activeTab: 'logs' | 'users' = 'logs';
  switchTab(tab: 'logs' | 'users') {
    this.activeTab = tab;
  }
}