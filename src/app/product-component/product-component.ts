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
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-component',
  imports: [ReactiveFormsModule],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {

  productService = inject(ProductService)
  productList = signal<any[]>([])
  builder = inject(FormBuilder)
  isShowModal = false

  isAddMode = true

  productForm = this.builder.group({
    id: [''],
    name: [''],
    description: [''],
    price: [''],
    unit: [''],
  })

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

  startAddProduct() {
    this.isShowModal = true
  }
  closeModal() {
    this.isShowModal = false
  }
  save(){
    console.log("mentés.....")
    this.createProduct();
  }
  createProduct() {
    const newProduct = {
      name: this.productForm.value.name,
      description: this.productForm.value.description,
      price: this.productForm.value.price,
      unit: this.productForm.value.unit
    }
    this.productService.create(newProduct).subscribe({
      next: (res) => {
        console.log(res)
        this.getProducts()
        this.closeModal()
        this.productForm.reset()
      },
      error: (error) => {
        console.error(error)
      },
    });
  }
}