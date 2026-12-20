import { AfterViewInit, Directive, ElementRef, OnDestroy } from '@angular/core';

/**
 * Moves a modal backdrop to document.body so its fixed positioning and
 * stacking context are not trapped inside a transformed MDI window frame.
 */
@Directive({
  selector: '[appPortalToBody]',
  standalone: true
})
export class PortalToBodyDirective implements AfterViewInit, OnDestroy {
  private anchor?: Comment;
  private moved = false;

  constructor(private readonly hostRef: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const element = this.hostRef.nativeElement;
    const parent = element.parentNode;
    if (!parent || parent === document.body) {
      return;
    }
    this.anchor = document.createComment('app-portal-anchor');
    parent.insertBefore(this.anchor, element);
    document.body.appendChild(element);
    this.moved = true;
  }

  ngOnDestroy(): void {
    if (!this.moved) {
      return;
    }
    const element = this.hostRef.nativeElement;
    if (element.parentNode === document.body) {
      document.body.removeChild(element);
    }
    if (this.anchor?.parentNode) {
      this.anchor.parentNode.insertBefore(element, this.anchor);
      this.anchor.parentNode.removeChild(this.anchor);
    }
    this.anchor = undefined;
    this.moved = false;
  }
}
