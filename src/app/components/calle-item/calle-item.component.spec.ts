import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalleItemComponent } from './calle-item.component';

describe('CalleItemComponent', () => {
  let component: CalleItemComponent;
  let fixture: ComponentFixture<CalleItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalleItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalleItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
