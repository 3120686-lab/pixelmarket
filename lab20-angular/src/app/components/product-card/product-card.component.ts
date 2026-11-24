import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-card', standalone: false,
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input({ required: true }) item!: Product;
  @Output() addToCart = new EventEmitter<number>();
  quantity = 1;
  isAdded = false;
  readonly stars = [1, 2, 3, 4, 5];

  changeQuantity(delta: number): void {
    if (!this.isAdded) {
      this.quantity = Math.min(99, Math.max(1, this.quantity + delta));
    }
  }

  add(): void {
    if (this.isAdded) return;
    this.isAdded = true;
    this.addToCart.emit(this.quantity);
  }
}
