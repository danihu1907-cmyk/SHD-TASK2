import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ReporteService {
  private reportes = [
    { id: 1, nombre: 'Reporte A', valor: 10, estado: 'ACTIVO' },
    { id: 2, nombre: 'Reporte B', valor: 5, estado: 'ALARMA' },
    { id: 3, nombre: 'Reporte C', valor: 7, estado: 'INACTIVO' },
  ];

  getReportes() {
    return this.reportes;
  }

  getReporteById(id: number) {
    return this.reportes.find((r) => r.id === id);
  }

  agregarReporte(reporte: any) {
    this.reportes.push(reporte);
  }
}
