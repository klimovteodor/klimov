import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHoverHighlight]',
  standalone: true,
})
export class HoverHighlightDirective {
  @Input() appHoverHighlight = 'rgba(106, 13, 173, 0.12)'; // підсвітка
  @Input() hoverScale = 1.02;

  constructor(private el: ElementRef, private r: Renderer2) {}

  @HostListener('mouseenter')
  onEnter() {
    this.r.setStyle(this.el.nativeElement, 'transform', `scale(${this.hoverScale})`);
    this.r.setStyle(this.el.nativeElement, 'box-shadow', '0 10px 24px rgba(0,0,0,.12)');
    this.r.setStyle(this.el.nativeElement, 'background', this.appHoverHighlight);
    this.r.setStyle(this.el.nativeElement, 'transition', 'all .2s ease');
  }

  @HostListener('mouseleave')
  onLeave() {
    this.r.removeStyle(this.el.nativeElement, 'transform');
    this.r.removeStyle(this.el.nativeElement, 'box-shadow');
    this.r.removeStyle(this.el.nativeElement, 'background');
  }
}
