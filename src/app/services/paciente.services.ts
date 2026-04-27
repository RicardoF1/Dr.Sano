import { Injectable, signal, computed } from '@angular/core';
import { Paciente } from '../models/paciente';

@Injectable({
  providedIn: 'root'
})
export class PacienteService {
  // Estado reactivo de la lista de pacientes
  private _pacientes = signal<Paciente[]>([]);
  
  // Exponemos la señal de solo lectura
  pacientes = this._pacientes.asReadonly();
  
  // Selector para contar pacientes
  totalPacientes = computed(() => this._pacientes().length);
  
  // Límite de aforo
  AFORO_MAXIMO = 10;

  agregarPaciente(paciente: Paciente) {
    if (this.totalPacientes() < this.AFORO_MAXIMO) {
      const nuevo = { ...paciente, id: Date.now() };
      this._pacientes.update(list => [...list, nuevo]);
      return true;
    }
    return false;
  }

  editarPaciente(pacienteActualizado: Paciente) {
  this._pacientes.update(list => 
    list.map(p => p.id === pacienteActualizado.id ? pacienteActualizado : p)
    );
  }

  eliminarPaciente(id: number) {
    this._pacientes.update(list => list.filter(p => p.id !== id));
  }
}