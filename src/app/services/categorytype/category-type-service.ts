import { Injectable } from '@angular/core';
import { TreeNode } from 'primeng/api';
import { CategoryType } from '../../model/category-type';
import * as DataCategorieType from './CategoryType.json';

@Injectable({
  providedIn: 'root'
})
export class CategoryTypeService {
  private data: CategoryType[] = (DataCategorieType as any).default as CategoryType[];

  getData(): CategoryType[] {
    return this.data;
  }

  // Recursivo: convierte CategoryType en TreeNode
  transformToTreeNode(category: CategoryType): TreeNode<CategoryType> {
    const node: TreeNode<CategoryType> = {
      data: category,
      children: [],
      expanded: true
    };

    if (category.categoriesType) {
      node.children = category.categoriesType.map(c => this.transformToTreeNode(c));
    }

    return node;
  }

  transformToListTreeNode(): TreeNode<CategoryType>[] {
    return this.getData().map(category => this.transformToTreeNode(category));
  }
}
