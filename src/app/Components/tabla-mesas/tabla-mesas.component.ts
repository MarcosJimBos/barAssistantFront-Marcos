import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Mesa {
  id: number;
  numero: string;
  estado: 'libre' | 'ocupada' | 'reservada';
  orden?: Orden;
}

export interface Orden {
  id: number;
  empresa: string;
  descripcion: string;
  total: number;
}

@Component({
  selector: 'app-tabla-mesas',
  standalone: true,
  imports: [CommonModule],   // 👈 habilita *ngFor, *ngIf y currency
  templateUrl: './tabla-mesas.component.html',
  styleUrls: ['./tabla-mesas.component.css']
})
export class TablaMesasComponent {
  mesas: Mesa[] = [
    { id: 1, numero: 'M1', estado: 'libre' },
    { id: 2, numero: 'M2', estado: 'ocupada', orden: { id: 101, empresa: 'Bar Valencia S.L.', descripcion: 'Café y tostada', total: 3.50 } },
    { id: 3, numero: 'M3', estado: 'libre' },
    { id: 4, numero: 'M4', estado: 'reservada' }
  ];

  asignarOrden(mesa: Mesa) {
    const nuevaOrden: Orden = {
      id: Date.now(),
      empresa: 'Bar Valencia S.L.',
      descripcion: 'Pedido de tapas y bebidas',
      total: 25.00
    };
    mesa.orden = nuevaOrden;
    mesa.estado = 'ocupada';
  }
}
