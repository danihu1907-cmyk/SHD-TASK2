import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ReporteService } from '../../services/reporte';

@Component({
  selector: 'app-formulario-reporte',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-reporte.html',
})
export class FormularioReporte {
  nombre = '';
  valor = 0;
  estado = 'ACTIVO';

  constructor(
    private reporteService: ReporteService,
    private router: Router,
  ) {}

  guardar() {
    const nuevo = {
      id: Date.now(),
      nombre: this.nombre,
      valor: this.valor,
      estado: this.estado,
    };

    this.reporteService.agregarReporte(nuevo);
    this.router.navigate(['/lista']);
  }
}
