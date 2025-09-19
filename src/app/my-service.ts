import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MyService {
    private items: any[] = [];

  constructor() { }

  // Get all items
  getItems() {
    return this.items;
  }

  // Add a new item
  addItem(item: any) {
    this.items.push(item);
  }

  // Remove all items
  clearItems() {
    this.items = [];
  }

  // Toggle a "completed" property (example)
  toggleItem(index: number) {
    if (this.items[index] && this.items[index].completed !== undefined) {
      this.items[index].completed = !this.items[index].completed;
    }
  }
}
