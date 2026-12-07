import { Component, inject } from '@angular/core';
import { ProductService } from '../shared/product-service';

@Component({
  selector: 'app-product-component',
  imports: [],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {

  productService = inject(ProductService)
  ngOnInit() {
    this.getProducts()
  }

  getProducts() {
    this.productService.findAll().subscribe({
      next: (res: any) => {
        console.log(res);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}