import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { PacienteService } from '../../services/paciente.services';
import { Paciente } from '../../models/paciente';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paciente',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './paciente.component.html'
})
export class PacienteComponent {
  private fb = inject(FormBuilder);
  public service = inject(PacienteService);

  // Estados para la edición
  isEditing = signal<boolean>(false);
  idEnEdicion = signal<number | null>(null);

  // Formulario Reactivo con validaciones
  pacienteForm = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    apellido: ['', [Validators.required]],
    dni: ['', [Validators.required, Validators.pattern('^[0-9]{8}$')]],
    edad: [null as any, [Validators.required, Validators.min(0), Validators.max(120)]],
    diagnostico: ['', [Validators.required, Validators.maxLength(200)]]
  });

  // Carga los datos de un paciente en el formulario para editar
  cargarParaEditar(paciente: Paciente) {
    this.isEditing.set(true);
    this.idEnEdicion.set(paciente.id!);
    this.pacienteForm.patchValue(paciente);
  }

  // Cancela la edición y limpia el formulario
  cancelarEdicion() {
    this.isEditing.set(false);
    this.idEnEdicion.set(null);
    this.pacienteForm.reset();
  }

  onSubmit() {
    if (this.pacienteForm.invalid) return;

    const datosPaciente = this.pacienteForm.value as Paciente;

    if (this.isEditing()) {
      // Lógica de Actualización
      this.service.editarPaciente({ ...datosPaciente, id: this.idEnEdicion()! });
      this.cancelarEdicion();
    } else {
      // Lógica de Registro Nuevo
      const exito = this.service.agregarPaciente(datosPaciente);
      if (exito) {
        this.pacienteForm.reset();
      } else {
        alert('¡Alerta! Se ha alcanzado el aforo máximo de 10 pacientes.');
      }
    }
  }
}