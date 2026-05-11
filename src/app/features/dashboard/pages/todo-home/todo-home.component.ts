import { Component, OnInit, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TaskService, Task } from '../../task.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-todo-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todo-home.component.html',
  styleUrl: './todo-home.component.css'
})
export class TodoHomeComponent implements OnInit {
  tasks = signal<Task[]>([]);
  form: FormGroup;
  editingTask = signal<Task | null>(null);

  constructor(
    private taskService: TaskService,
    public auth: AuthService,
    private fb: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: Object 
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.maxLength(200)]],
      priority: [false]
    });
  }

  ngOnInit(): void {
    this.loadTasks();
  }

  // MÉTODO BLINDADO PARA EL MODAL
  openModal() {
    if (isPlatformBrowser(this.platformId)) {
      // Accedemos a bootstrap a través de window para evitar el ReferenceError
      const _bootstrap = (window as any).bootstrap;
      
      if (_bootstrap) {
        const modalElement = document.getElementById('modalSignin');
        if (modalElement) {
          const modal = new _bootstrap.Modal(modalElement);
          modal.show();
        }
      } else {
        console.error('Bootstrap JS no se ha cargado todavía en el navegador.');
      }
    }
  }

  loadTasks(): void {
    this.taskService.getMyTasks().subscribe({
      next: (tasks) => this.tasks.set(tasks),
      error: (err) => console.error('Error al cargar:', err)
    });
  }

  submit(): void {
    if (this.form.invalid) return;

    const taskData = this.form.value;
    const request$ = this.editingTask()
      ? this.taskService.updateTask(this.editingTask()!.id, taskData)
      : this.taskService.createTask(taskData);

    request$.subscribe({
      next: () => {
        this.loadTasks();
        this.form.reset({ priority: false });
        this.editingTask.set(null);
        
        // Cerrar modal de forma segura
        if (isPlatformBrowser(this.platformId)) {
          const _bootstrap = (window as any).bootstrap;
          const modalElement = document.getElementById('modalSignin');
          if (_bootstrap && modalElement) {
            const modalInstance = _bootstrap.Modal.getInstance(modalElement);
            if (modalInstance) modalInstance.hide();
          }
        }
      },
      error: (err: any) => console.error('Error al guardar:', err)
    });
  }

  openEdit(task: Task): void {
    this.editingTask.set(task);
    this.form.patchValue(task);
    this.openModal();
  }

  delete(task: Task): void {
    if (confirm(`¿Eliminar "${task.name}"?`)) {
      this.taskService.deleteTask(task.id!).subscribe(() => this.loadTasks());
    }
  }

  getSubtasks(description: string): string[] {
    if (!description) return [];
    return description.split(',').map(s => s.trim()).filter(s => s.length > 0);
  }
}