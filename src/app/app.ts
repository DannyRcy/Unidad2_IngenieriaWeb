import { Component } from '@angular/core';
import { PacientesComponent } from './pages/pacientes/pacientes.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PacientesComponent],
  template: `<app-pacientes></app-pacientes>`
})
export class AppComponent {}