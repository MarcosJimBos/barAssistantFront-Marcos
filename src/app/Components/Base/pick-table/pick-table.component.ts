import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TreeTableModule } from 'primeng/treetable';
import { ButtonModule } from 'primeng/button';
import { TreeNode } from 'primeng/api';
import { Message } from '../message/message';

// Tipo para los datos de cada nodo
type CategoriaData = { id: number; name: string };

@Component({
  selector: 'app-pick-table',
  standalone: true,
  imports: [CommonModule, TreeTableModule, ButtonModule, Message],
  templateUrl: './pick-table.component.html',
  styleUrls: ['./pick-table.component.css']
})
export class PickTable {
  // Mensaje de error o advertencia
  message: string = '';

  // Nodo actualmente seleccionado
  selectedNode!: TreeNode<CategoriaData>;

  // Árbol de entrada con jerarquía de categorías
  inputData = input<TreeNode<CategoriaData>[]>([
    {
      key: '1',
      data: { id: 1, name: 'Bebidas' },
      children: [
        {
          key: '1-1',
          data: { id: 2, name: 'Refrescos' },
          children: [
            { key: '1-1-1', leaf: true, data: { id: 101, name: 'Light' } },
            { key: '1-1-2', leaf: true, data: { id: 102, name: 'Zero' } },
            { key: '1-1-3', leaf: true, data: { id: 103, name: 'Sin azúcar' } }
          ]
        }
      ]
    },
    {
      key: '2',
      data: { id: 3, name: 'Pizzas' },
      children: [
        { key: '2-1', leaf: true, data: { id: 201, name: 'Margarita' } },
        { key: '2-2', leaf: true, data: { id: 202, name: 'Cuatro quesos' } }
      ]
    }
  ]);

  // Lista de nodos seleccionados (lado derecho)
  values2 = signal<TreeNode<CategoriaData>[]>([]);

  // Emisión de nodos seleccionados
  outputData = output<TreeNode<CategoriaData>[]>();

  // Maneja la selección de un nodo
  manejarSeleccioNode($event: any) {
    this.selectedNode = $event.node;
  }

  // Mueve un nodo hoja a la lista de destino
  moveToRigth($event: Event) {
    if (!this.selectedNode || !this.selectedNode.leaf) {
      this.message = 'Selecció invàlida: Selecciona una fulla per transferir.';
      return;
    }

    const yaExiste = this.values2().some(n => n.key === this.selectedNode.key);
    if (yaExiste) {
      this.message = 'El node ja existeix al llistat de destinació.';
      return;
    }

    const nuevoNodo: TreeNode<CategoriaData> = {
      ...this.selectedNode,
      parent: undefined
    };

    this.values2.update(actual => [...actual, nuevoNodo]);
    this.outputData.emit(this.values2());
    this.message = '';
  }

  // Mueve todas las hojas del árbol de origen al destino (evita duplicados)
  moveAllToRight() {
    const origen = this.inputData() ?? [];

    const hojas: TreeNode<CategoriaData>[] = [];
    const recolectarHojas = (nodos: TreeNode<CategoriaData>[]) => {
      for (const n of nodos) {
        if (n.leaf) {
          hojas.push(n);
        } else if (n.children && n.children.length) {
          recolectarHojas(n.children);
        }
      }
    };
    recolectarHojas(origen);

    if (hojas.length === 0) {
      this.message = 'No hi ha fulles per transferir.';
      return;
    }

    const yaEnDestino = new Set(this.values2().map(n => n.key));
    const nuevos = hojas
      .filter(h => !yaEnDestino.has(h.key))
      .map(h => ({ ...h, parent: undefined } as TreeNode<CategoriaData>));

    if (nuevos.length === 0) {
      this.message = 'Totes les fulles ja estan al llistat de destinació.';
      return;
    }

    this.values2.update(actual => [...actual, ...nuevos]);
    this.outputData.emit(this.values2());
    this.message = '';
  }
}
