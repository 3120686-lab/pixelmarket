import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-product-list', standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  @Output() addToCart = new EventEmitter<number>();

  constructor(private dataService: ProductsService) {}

  ngOnInit(): void {
    this.products = this.dataService.getData();
  }

  trackById(_index: number, product: Product): number {
    return product.id;
  }
}
