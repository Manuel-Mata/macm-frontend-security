import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AlertService {
  private alertSource = new Subject<{type: string, message: string} | null>();
  alert$ = this.alertSource.asObservable();

  success(message: string) {
    this.alertSource.next({ type: 'success', message });
  }

  error(message: string) {
    this.alertSource.next({ type: 'danger', message });
  }

  clear() {
    this.alertSource.next(null);
  }
}