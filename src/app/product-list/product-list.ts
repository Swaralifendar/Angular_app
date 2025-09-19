import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightTextDirective } from '../highlight-text';

@Component({
  selector: 'app-product-list',
  standalone : true,
  imports: [CommonModule, HighlightTextDirective],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductList {
    products = [
    { name: 'Laptop', price: 1500 },
    { name: 'Mouse', price: 500 },
    { name: 'Keyboard', price: 800 },
    { name: 'Smartphone', price: 2000 },
    { name: 'Headphones', price: 1200 }
  ];
}
