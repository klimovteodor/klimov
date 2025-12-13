import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Gadget } from '../models/gadget.model';
import { map } from 'rxjs/operators'; // або import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {

  private readonly items: Gadget[] = [
    { id: 1, name: 'Smart Watch X', brand: 'Apple', price: 1999, inStock: true },
    { id: 2, name: 'Wireless Headphones Pro', brand: 'Sony', price: 4999, inStock: false },
    { id: 3, name: 'Power Bank 20000mAh', brand: 'Anker', price: 1299, inStock: true },
    { id: 4, name: 'iPhone 13', brand: 'Apple', price: 20000, inStock: false },
  ];

  private readonly itemsSubject = new BehaviorSubject<Gadget[]>(this.items);
  readonly items$ = this.itemsSubject.asObservable();

  addItem(item: Omit<Gadget, 'id'>): void {
    const current = this.itemsSubject.value;
    const nextId = current.length ? Math.max(...current.map(x => x.id)) + 1 : 1;

    const newItem: Gadget = { id: nextId, ...item };

    const updated = [newItem, ...current];
    this.itemsSubject.next(updated);
  }


  getItems(): Observable<Gadget[]> {
    return of(this.items);
  }


  filterItems(query: string): void {
    const q = query.trim().toLowerCase();

    if (!q) {
      this.itemsSubject.next(this.items);
      return;
    }

    const filtered = this.items.filter(x =>
      x.name.toLowerCase().includes(q) || x.brand.toLowerCase().includes(q)
    );

    this.itemsSubject.next(filtered);
  }

  getItemById(id: number): Observable<Gadget | undefined> {
    return this.getItems().pipe(
      map(items => items.find(x => x.id === id))
    );
  }
}
