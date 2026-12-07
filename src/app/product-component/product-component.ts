/*
* File: product-component.ts
* Author: Szász Benedek
* Copyright: 2026, Szász Benedek
* Group: Szoft II-N
* Date: 2026-12-07
* Github: https://github.com/BenedekSzasz
* Licenc: MIT
*/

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