import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BarrioItemComponent } from './barrio-item.component';

describe('BarrioItemComponent', () => {
  let component: BarrioItemComponent;
  let fixture: ComponentFixture<BarrioItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarrioItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BarrioItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
