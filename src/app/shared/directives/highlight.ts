import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]', 
  standalone: true
})
export class HighlightDirective {

  @Input() appHighlightColor: string = 'rgba(0, 0, 0, 0.2)';

  @HostBinding('style.boxShadow') shadow: string = 'none';
  @HostBinding('style.transform') scale: string = 'scale(1)';
  @HostBinding('style.transition') transition: string = 'all 0.3s ease-in-out';
  @HostBinding('style.cursor') cursor: string = 'pointer';

  @HostListener('mouseenter') onMouseEnter() {
    this.shadow = `0 10px 20px ${this.appHighlightColor}`;
    this.scale = 'scale(1.03)'; 
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.shadow = 'none';
    this.scale = 'scale(1)';
  }
}