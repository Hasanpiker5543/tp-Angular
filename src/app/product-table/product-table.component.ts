import { Component } from '@angular/core';
import { ProductModel } from '../product.model';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [],
  templateUrl: './product-table.component.html',
  styleUrl: './product-table.component.css'
})
export class ProductTableComponent {
  productsList: ProductModel[] = [];

  constructor(private productService: ProductService) {
    this.productsList = this.productService.getProducts();
  }

  deleteProduct(id: number): void {
    this.productsList = this.productsList.filter(product => product.id !== id);
  }
}
