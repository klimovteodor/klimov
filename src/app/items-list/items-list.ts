import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

import { Gadget } from '../shared/models/gadget.model';
import { ItemCardComponent } from '../item-card/item-card';
import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCardComponent],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css'],
})
export class ItemsListComponent implements OnInit {
  searchTerm = '';
  filteredItems$!: Observable<Gadget[]>; // <-- ініціалізуємо в ngOnInit

  constructor(private readonly dataService: DataService) {}

  ngOnInit(): void {
    this.filteredItems$ = this.dataService.items$; // <-- тут вже можна
    this.dataService.getItems().subscribe(); // ініціалізує дані в сервісі
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.dataService.filterItems(value);
  }

  trackById(_: number, item: Gadget): number {
    return item.id;
  }
}
