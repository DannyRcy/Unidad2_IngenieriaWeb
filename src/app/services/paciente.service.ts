import { Injectable, signal } from '@angular/core';
import { Paciente } from '../models/paciente';

@Injectable({
  providedIn: 'root'
})
export class PacienteService {

  pacientes = signal<Paciente[]>([]);

  constructor() {
    const data = localStorage.getItem('pacientes');
    if (data) {
      this.pacientes.set(JSON.parse(data));
    }
  }

  guardarLocal() {
    localStorage.setItem('pacientes', JSON.stringify(this.pacientes()));
  }

  agregar(p: Paciente) {
    if (this.pacientes().length >= 10) {
      alert('Máximo 10 pacientes');
      return false;
    }
    this.pacientes.update(lista => [...lista, p]);
    this.guardarLocal();
    return true;
  }

  eliminar(id: number) {
    this.pacientes.update(lista => lista.filter(p => p.id !== id));
    this.guardarLocal();
  }

  actualizar(pacienteActualizado: Paciente) {
    this.pacientes.update(lista =>
      lista.map(p => p.id === pacienteActualizado.id ? pacienteActualizado : p)
    );
    this.guardarLocal();
  }
}