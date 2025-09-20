import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualizarMarcadorComponent } from './actualizar-marcador.component';

describe('ActualizarMarcadorComponent', () => {
  let component: ActualizarMarcadorComponent;
  let fixture: ComponentFixture<ActualizarMarcadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualizarMarcadorComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ActualizarMarcadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
