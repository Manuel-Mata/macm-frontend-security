import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AuditLog {
  id: number;
  action: string;
  details: string;
  ip: string;
  createdAt: string;
  user: {
    username: string;
    name: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuditService {
  private apiUrl = `${environment.apiUrl}/audit`;

  constructor(private http: HttpClient) {}

  getAllLogs(): Observable<AuditLog[]> {
    // El JwtInterceptor que ya tienes se encargará de pegar el token automáticamente
    return this.http.get<AuditLog[]>(this.apiUrl);
  }
}