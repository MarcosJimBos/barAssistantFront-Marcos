import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableIngredientesComponent } from './table-ingredientes.component';

describe('TableIngredientesComponent', () => {
  let component: TableIngredientesComponent;
  let fixture: ComponentFixture<TableIngredientesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableIngredientesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableIngredientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
