import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaReportes } from './lista-reportes';

describe('ListaReportes', () => {
  let component: ListaReportes;
  let fixture: ComponentFixture<ListaReportes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaReportes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaReportes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
