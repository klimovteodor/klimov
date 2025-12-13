import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Gadget } from '../shared/models/gadget.model';
import { HoverHighlightDirective } from '../shared/directives/hover-highlight.directive';
import { TruncatePipe } from '../shared/pipes/truncate.pipe';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe, HoverHighlightDirective],
  templateUrl: './item-card.html',
  styleUrls: ['./item-card.css'],
})
export class ItemCardComponent {
  @Input() item!: Gadget;
}
