import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioReporte } from './formulario-reporte';

describe('FormularioReporte', () => {
  let component: FormularioReporte;
  let fixture: ComponentFixture<FormularioReporte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioReporte]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioReporte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
