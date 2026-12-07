import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../shared/product-service';

@Component({
  selector: 'app-product-component',
  imports: [],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {

  productService = inject(ProductService)
  productList = signal<any[]>([])

  ngOnInit() {
    this.getProducts()
  }

  getProducts() {
    this.productService.findAll().subscribe({
      next: (res: any) => {
        console.log(res);
        this.productList.set(res.data);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}