import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UseercrudComponent } from './useercrud.component';

describe('UseercrudComponent', () => {
  let component: UseercrudComponent;
  let fixture: ComponentFixture<UseercrudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UseercrudComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UseercrudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
