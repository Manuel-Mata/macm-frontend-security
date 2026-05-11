import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditService, AuditLog } from '../../../../core/services/audit.service';

@Component({
  selector: 'app-audit-log',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audit-log.component.html'
})
export class AuditLogComponent implements OnInit {
  logs = signal<AuditLog[]>([]);

  constructor(private auditSvc: AuditService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs() {
    this.auditSvc.getAllLogs().subscribe({
      next: (data) => this.logs.set(data),
      error: (err) => console.error('Error cargando logs:', err)
    });
  }

  // Método para asignar colores de Bootstrap según la acción
  getBadgeClass(action: string): string {
    if (action.includes('POST')) return 'bg-success';
    if (action.includes('PATCH')) return 'bg-primary';
    if (action.includes('DELETE')) return 'bg-danger';
    return 'bg-secondary';
  }
}