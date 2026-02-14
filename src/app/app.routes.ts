import { Routes } from '@angular/router';
import { ListaReportes } from './components/lista-reportes/lista-reportes';
import { FormularioReporte } from './components/formulario-reporte/formulario-reporte';
import { DetalleReporte } from './components/detalle-reporte/detalle-reporte';

export const routes: Routes = [
  { path: 'lista', component: ListaReportes },
  { path: 'formulario', component: FormularioReporte },
  { path: 'detalle/:id', component: DetalleReporte },

  { path: '', redirectTo: 'lista', pathMatch: 'full' },
];
