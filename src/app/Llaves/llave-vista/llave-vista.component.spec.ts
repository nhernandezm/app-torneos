import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LlaveVistaComponent } from './llave-vista.component';

describe('LlaveVistaComponent', () => {
  let component: LlaveVistaComponent;
  let fixture: ComponentFixture<LlaveVistaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LlaveVistaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LlaveVistaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
