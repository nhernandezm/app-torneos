import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotoneraFooterComponent } from './footer.component';

describe('BotoneraFooterComponent', () => {
  let component: BotoneraFooterComponent;
  let fixture: ComponentFixture<BotoneraFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotoneraFooterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BotoneraFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
