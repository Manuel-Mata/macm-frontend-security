import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditService, AuditLog } from '../../core/services/audit.service';

@Component({
  selector: 'app-audit-log',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audit-log.component.html',
  styleUrl: './audit-log.component.css'
})
export class AuditLogComponent implements OnInit {
  logs = signal<AuditLog[]>([]);
  loading = signal(true);

  constructor(private auditSvc: AuditService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs() {
    this.auditSvc.getAllLogs().subscribe({
      next: (data) => {
        this.logs.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  // Helper para darle color a las acciones
  getBadgeClass(action: string): string {
    const actionMap: any = {
      'LOGIN': 'bg-success-subtle text-success border-success',
      'CREATE_TASK': 'bg-primary-subtle text-primary border-primary',
      'DELETE_TASK': 'bg-danger-subtle text-danger border-danger',
      'UPDATE_TASK': 'bg-info-subtle text-info border-info',
      'LOGOUT': 'bg-secondary-subtle text-secondary border-secondary'
    };
    return actionMap[action] || 'bg-light text-dark border-dark';
  }
}