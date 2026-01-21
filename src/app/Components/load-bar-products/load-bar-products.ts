import { Component, ChangeDetectorRef, signal } from '@angular/core';
import { PickListModule } from 'primeng/picklist';
import { ProductTypeService } from '../../services/productype/product-type-service';
import { ProductType } from '../../services/product-type';
import { CommonModule } from '@angular/common';
import { CategoryTypeService } from '../../services/categorytype/category-type-service';
import { CategoryType } from '../../model/category-type';
import { Tree, TreeNodeDropEvent } from 'primeng/tree';
import { TreeDragDropService, TreeNode } from 'primeng/api';
@Component({
  selector: 'app-load-bar-products',
  imports: [PickListModule, CommonModule, Tree],
  providers: [CategoryTypeService, TreeDragDropService],
  templateUrl: './load-bar-products.html',
  styleUrl: './load-bar-products.css'
})
export class LoadBarProducts {

  categoriesType: CategoryType[] = [];
  targetCategories: CategoryType[] = [];
  value1 = signal<TreeNode[]>([]);

  value2 = signal<TreeNode[]>([]);
  constructor(private categoriesTypeService: CategoryTypeService,
    private cdr: ChangeDetectorRef) {
    this.categoriesType = this.categoriesTypeService.getData();
    const val1 = this.categoriesTypeService.transformToListTreeNode();
    console.log(val1);
    this.value1.set(val1);
    this.value2.set([]);
    this.cdr.markForCheck();
    console.log('LoadBarProducts initialized');
    console.log(this.value1());
  }
  onNodeDropHandler($event: TreeNodeDropEvent) {
    console.log('Node dropped', $event);
  }
}
