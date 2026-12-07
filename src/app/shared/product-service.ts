/*
* File: product-service.ts
* Author: Szász Benedek
* Copyright: 2026, Szász Benedek
* Group: Szoft II-N
* Date: 2026-12-07
* Github: https://github.com/BenedekSzasz
* Licenc: MIT
*/

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  http = inject(HttpClient)
  url = 'http://localhost:8000/api/products'

  findAll() {
    return this.http.get(this.url)
  }

  create(product: any) {
    return this.http.post(this.url, product)
  }
}


