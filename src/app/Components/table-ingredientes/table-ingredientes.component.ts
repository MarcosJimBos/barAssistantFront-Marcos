import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';

interface IngredientType {
  id: number;
  name: string;
  description: string;
  image: string;
  quantity: number;
  customizable: boolean;
}

@Component({
  selector: 'app-tabla-ingredientes',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, DialogModule, FormsModule, CheckboxModule],
  templateUrl: './table-ingredientes.component.html',
  styleUrls: ['./table-ingredientes.component.css']
})
export class TablaIngredientesComponent {
  ingredientes: IngredientType[] = [
    {
      id: 1,
      name: 'Tomato',
      description: 'A fresh red tomato, perfect for pizzas.',
      image: '../../assets/images/tomato.png',
      quantity: 5,
      customizable: false
    },
    {
      id: 2,
      name: 'Cheese',
      description: 'A block of cheddar cheese, great for pizzas.',
      image: '../../assets/images/cheese.png',
      quantity: 10,
      customizable: true
    }
  ];

  ingredienteDialogVisible = false;
  isEditing = false;
  ingredienteForm: IngredientType = this.resetForm();
  selectedIngrediente: IngredientType | null = null;

  resetForm(): IngredientType {
    return {
      id: 0,
      name: '',
      description: '',
      image: '',
      quantity: 0,
      customizable: false
    };
  }

  showAddDialog(): void {
    this.isEditing = false;
    this.ingredienteForm = this.resetForm();
    this.ingredienteDialogVisible = true;
  }

  showEditDialog(ingrediente: IngredientType): void {
    this.isEditing = true;
    this.ingredienteForm = { ...ingrediente };
    this.selectedIngrediente = ingrediente;
    this.ingredienteDialogVisible = true;
  }

  saveIngrediente(): void {
    if (this.isEditing && this.selectedIngrediente) {
      const index = this.ingredientes.findIndex(i => i.id === this.selectedIngrediente!.id);
      if (index !== -1) {
        this.ingredientes[index] = { ...this.ingredienteForm };
      }
    } else {
      this.ingredienteForm.id = Date.now();
      if (!this.ingredienteForm.image) {
        this.ingredienteForm.image = '../../assets/images/default.png';
      }
      this.ingredientes.push({ ...this.ingredienteForm });
    }
    this.ingredienteDialogVisible = false;
  }

  deleteIngrediente(ingrediente: IngredientType): void {
    this.ingredientes = this.ingredientes.filter(i => i.id !== ingrediente.id);
  }
}
