import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReporteService } from '../../services/reporte';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista-reportes',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './lista-reportes.html',
})
export class ListaReportes implements OnInit {
  reportes: any[] = [];
  filtroEstado = 'TODOS';

  constructor(private reporteService: ReporteService) {}

  ngOnInit(): void {
    this.reportes = this.reporteService.getReportes();
  }
}
