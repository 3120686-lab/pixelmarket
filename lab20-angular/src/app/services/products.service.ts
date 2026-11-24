import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly products: Product[] = [
    { id: 1, name: 'Landing Page Template', price: 18,
      imageUrl: 'assets/images/landing-page.jpg', rating: 5, category: 'Templates' },
    { id: 2, name: 'Social Media Kit', price: 16,
      imageUrl: 'assets/images/social-media.jpg', rating: 4, category: 'Marketing' },
    { id: 3, name: 'Design', price: 16,
      imageUrl: 'assets/images/design.jpg', rating: 5, category: 'UI Design' }
  ];

  getData(): Product[] {
    return this.products.map(product => ({ ...product }));
  }
}
