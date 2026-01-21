import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductService } from './services/product.service';
import { CommonModule } from '@angular/common';  
import { LoginComponent } from './Components/login-component/login-component';
import { TablaClientesComponent } from './Components/tabla-clientes/tabla-clientes.component';
import { TablaIngredientesComponent } from "./Components/table-ingredientes/table-ingredientes.component";
import { PickTable } from './Components/Base/pick-table/pick-table.component';
import { TablaMesasComponent } from './Components/tabla-mesas/tabla-mesas.component';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoginComponent, TablaIngredientesComponent, TablaClientesComponent,PickTable, TablaMesasComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [ProductService]
})
export class AppComponent {
  title = 'barAssistant';
}
