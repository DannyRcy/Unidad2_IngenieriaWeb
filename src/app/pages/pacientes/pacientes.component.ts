import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

import { PacienteService } from '../../services/paciente.service';
import { Paciente } from '../../models/paciente';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pacientes.component.html',
  styleUrls: ['./pacientes.component.css']
})
export class PacientesComponent {

  editando = false;
  idActual: number | null = null;
  enviado = false;

  form!: FormGroup;

  constructor(private fb: FormBuilder, public service: PacienteService) {

    this.form = this.fb.group({
      // DNI: exactamente 8 números
      dni: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{8}$')
      ]],

      // Nombres: mínimo 3 letras
      nombres: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$')
      ]],

      // Apellidos: mínimo 3 letras
      apellidos: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$')
      ]],

      // Edad: entre 1 y 120
      edad: ['', [
        Validators.required,
        Validators.min(1),
        Validators.max(120)
      ]],

      // Teléfono: exactamente 9 números
      telefono: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{9}$')
      ]],

      // Diagnóstico: mínimo 5 caracteres
      diagnostico: ['', [
        Validators.required,
        Validators.minLength(5)
      ]]
    });

  }

  guardar() {
    this.enviado = true;

    if (this.form.invalid) return;

    const paciente: Paciente = {
      id: this.idActual ?? Date.now(),
      ...this.form.value as any
    };

    if (this.editando) {
      this.service.actualizar(paciente);
    } else {
      if (!this.service.agregar(paciente)) return;
    }

    this.form.reset();
    this.editando = false;
    this.idActual = null;
    this.enviado = false;
  }

  editar(p: any) {
    this.form.patchValue(p);
    this.editando = true;
    this.idActual = p.id;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar paciente?')) {
      this.service.eliminar(id);
    }
  }

  // 👇 Métodos auxiliares para validar en HTML
  campoInvalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!(control && control.invalid && (control.touched || this.enviado));
  }
}