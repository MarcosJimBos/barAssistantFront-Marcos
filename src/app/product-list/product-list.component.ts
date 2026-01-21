import { TableModule } from 'primeng/table';
import { Component, input, output } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../model/product';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button'
import { SelectChangeEvent, SelectModule } from 'primeng/select';
import { Select } from '../Components/Base/select/select';


@Component({
  selector: 'app-product-list',
  imports: [FormsModule, TableModule, ButtonModule, SelectModule, Select],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {



  clickedRow: number = -1;
  selectedProduct: Product = {} as Product;

  tableProducts: Product[] = [];
  productAdded = output<Product>();
  selectableProducts: Product[] = [];
  onItemSelected(event: Product) {
    alert(event.name);
  }
  addProduct2() {
    this.addProduct();
  }
  addProduct() {
    this.productService.addProduct(null);

  }
  editProduct(fila: number) {
    (this.clickedRow === fila) ? this.clickedRow = -1 : this.clickedRow = fila;

  }
  deleteProduct(id: number) {
    try {
      this.productService.delete(id)

    } catch (error) {
      alert(error);
    }

  }
  productSelected($event: SelectChangeEvent) {
    //this.selectedProduct = event.value;
    this.productAdded.emit(this.selectedProduct);
    console.log(this.selectedProduct);

    //this.selectableProducts = this.selectableProducts.filter(p => p.id !== this.tableProducts.has(this.selectedProduct.id));
  }
  constructor(private productService: ProductService) {
    //let ids = this.tableProducts.map(p => p.id);
    this.tableProducts = this.productService.getAllProducts();
    //this.selectableProducts = this.products

  }
}
