import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';

interface SectionType {
  id: number;
  name: string;
  description: string;
}

interface CategoryType {
  id: number;
  name: string;
  description: string;
  image: string;
  categoriesType?: CategoryType[] | null;
}

interface IngredientType {
  id: number;
  name: string;
  description: string;
  image: string;
  quantity: number;
  customizable: boolean;
}

interface ProductType {
  id: number;
  name: string;
  description: string;
  sellPrice: number;
  image: string;
  quantity: number;
  sectionType: SectionType;
  CategoryType: CategoryType[];
  ingredientType?: IngredientType[] | null;
}

@Component({
  selector: 'app-tabla-productos-bar',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, DialogModule, FormsModule, CheckboxModule],
  templateUrl: './tabla-clientes.component.html',
  styleUrls: ['./tabla-clientes.component.css']
})
export class TablaClientesComponent {
  productos: ProductType[] = [
    {
      id: 1,
      name: 'Pizza Margarita',
      description: 'Deliciosa pizza margarita con salsa de tomate, queso mozzarella.',
      sellPrice: 12.5,
      image: '../../assets/images/pizzaMargherita.png',
      quantity: 30,
      sectionType: {
        id: 1,
        name: 'Cuina',
        description: 'Secció dedicada als plats principals i aperitius.'
      },
      CategoryType: [
        {
          id: 3,
          name: 'Pizzes',
          description: 'Variedad de pizzes ',
          image: '../../assets/images/pizza.png',
          categoriesType: null
        }
      ],
      ingredientType: [
        {
          id: 2,
          name: 'Tomato',
          description: 'A fresh red tomato, perfect for pizzas.',
          image: '../../assets/images/tomato.png',
          quantity: 5,
          customizable: true
        },
        {
          id: 3,
          name: 'Cheese',
          description: 'A block of cheddar cheese, great for pizzas.',
          image: '../../assets/images/cheese.png',
          quantity: 5,
          customizable: true
        }
      ]
    },
    {
      id: 2,
      name: 'Refresco de Cola',
      description: 'Bebida refrescante de cola servida con hielo y una rodaja de limón.',
      sellPrice: 3.0,
      image: '../../assets/images/cola.png',
      quantity: 100,
      sectionType: {
        id: 2,
        name: 'Barra',
        description: 'Secció dedicada a les begudes i còctels.'
      },
      CategoryType: [
        {
          id: 2,
          name: 'Refrescos',
          description: 'Bebidas frías y carbonatadas sin alcohol.',
          image: '../../assets/images/softDrinks.png',
          categoriesType: null
        }
      ],
      ingredientType: null
    }
  ];

  productoDialogVisible = false;
  isEditing = false;
  productoForm: ProductType = this.resetForm();
  selectedProducto: ProductType | null = null;

  resetForm(): ProductType {
    return {
      id: 0,
      name: '',
      description: '',
      sellPrice: 0,
      image: '',
      quantity: 0,
      sectionType: { id: 0, name: '', description: '' },
      CategoryType: [],
      ingredientType: []
    };
  }

  showAddDialog(): void {
    this.isEditing = false;
    this.productoForm = this.resetForm();
    this.productoDialogVisible = true;
  }

  showEditDialog(producto: ProductType): void {
    this.isEditing = true;
    this.productoForm = { ...producto };
    this.selectedProducto = producto;
    this.productoDialogVisible = true;
  }

  saveProducto(): void {
    if (this.isEditing && this.selectedProducto) {
      const index = this.productos.findIndex(p => p.id === this.selectedProducto!.id);
      if (index !== -1) {
        this.productos[index] = { ...this.productoForm };
      }
    } else {
      this.productoForm.id = Date.now();
      this.productos.push({ ...this.productoForm });
    }
    this.productoDialogVisible = false;
  }

  deleteProducto(producto: ProductType): void {
    this.productos = this.productos.filter(p => p.id !== producto.id);
  }
}
