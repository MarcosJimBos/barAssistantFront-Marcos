import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaMesasComponent } from './tabla-mesas.component';

describe('TablaMesasComponent', () => {
  let component: TablaMesasComponent;
  let fixture: ComponentFixture<TablaMesasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaMesasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaMesasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
