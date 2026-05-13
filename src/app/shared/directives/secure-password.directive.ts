import { Directive } from '@angular/core';

@Directive({
  selector: '[appSecurePassword]',
  standalone: true 
})
export class SecurePasswordDirective {
  constructor() { }
}