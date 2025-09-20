import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotoneraHeaderComponent } from './botonera-header.component';

describe('BotoneraHeaderComponent', () => {
  let component: BotoneraHeaderComponent;
  let fixture: ComponentFixture<BotoneraHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotoneraHeaderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BotoneraHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
