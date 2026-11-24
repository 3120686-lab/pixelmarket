import { Component } from '@angular/core';

@Component({
  selector: 'app-root', standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  cartCount = 0;

  onAddToCart(quantity: number): void {
    this.cartCount += quantity;
  }
}
