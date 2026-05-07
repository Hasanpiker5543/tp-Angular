import { Component } from '@angular/core';
import { ProductTableComponent } from './product-table/product-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductTableComponent],
  template: `
    <main class="container py-5">
      <h1 class="mb-4 text-center">Travail Pratique : Tableau de Produits</h1>
      <app-product-table />
    </main>
  `
})
export class AppComponent {}
