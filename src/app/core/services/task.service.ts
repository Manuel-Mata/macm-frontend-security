import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface Task {
  id: number;
  name: string;
  description: string;
  priority: boolean;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private url = `${environment.apiUrl}/tasks`;

  constructor(private http: HttpClient) {}

  getMyTasks(): Observable<Task[]> { 
    return this.http.get<Task[]>(this.url); 
  }

  createTask(data: Partial<Task>): Observable<Task> {
     return this.http.post<Task>(this.url, data); 
  }

  updateTask(id: number, data: Partial<Task>): Observable<Task> { 
    return this.http.patch<Task>(`${this.url}/${id}`, data); 
  }

  deleteTask(id: number): Observable<any> { 
    return this.http.delete(`${this.url}/${id}`); 
  }
}