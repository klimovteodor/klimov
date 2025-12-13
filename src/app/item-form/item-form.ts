import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { DataService } from '../shared/services/data.service';
import { Gadget } from '../shared/models/gadget.model';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './item-form.html',
  styleUrls: ['./item-form.css'],
})
export class ItemFormComponent {
  isSubmitted = false;

  form = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    brand: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    price: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    inStock: new FormControl<boolean>(true, { nonNullable: true }),
  });

  constructor(private readonly dataService: DataService, private readonly router: Router) {}

  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    this.isSubmitted = true;

    if (this.form.invalid) return;

    const newItem: Omit<Gadget, 'id'> = {
      name: this.f.name.value,
      brand: this.f.brand.value,
      price: this.f.price.value,
      inStock: this.f.inStock.value,
    };

    this.dataService.addItem(newItem);
    this.router.navigate(['/items']);
  }
}
