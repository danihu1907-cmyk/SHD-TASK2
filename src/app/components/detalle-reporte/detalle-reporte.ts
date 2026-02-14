import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ReporteService } from '../../services/reporte';

@Component({
  selector: 'app-detalle-reporte',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalle-reporte.html',
})
export class DetalleReporte implements OnInit {
  reporte: any;

  constructor(
    private route: ActivatedRoute,
    private reporteService: ReporteService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.reporte = this.reporteService.getReporteById(id);
  }
}
