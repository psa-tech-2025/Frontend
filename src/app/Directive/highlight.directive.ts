import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {

  constructor( private el :ElementRef , private render: Renderer2) { }
@HostListener('mouseenter') onMouseenter() {

  this.render.setStyle(this.el.nativeElement , 'backgroundColor','red');

}
@HostListener('mouseleave') onMouseleave() {
  this.render.removeStyle(this.el.nativeElement, 'backgroundColor')
}
}
