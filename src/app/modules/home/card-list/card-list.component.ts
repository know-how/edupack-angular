import {Component, ElementRef, Input, Renderer2} from '@angular/core';
import {ModuleList} from "./ModuleList";
import {MatCard, MatCardContent} from "@angular/material/card";
import {Router, RouterLink} from "@angular/router";
import {MatIcon} from "@angular/material/icon";
import {MatListItemIcon} from "@angular/material/list";

@Component({
    selector: 'app-card-list',
    imports: [
        MatCard,
        MatCardContent,
        RouterLink,
        MatIcon,
        MatListItemIcon
    ],
    templateUrl: './card-list.component.html',
    styleUrl: './card-list.component.scss'
})
export class CardListComponent {
  @Input() module: ModuleList | any;
  @Input() routerLink: string | undefined;

  constructor(
    private router: Router,
    private elementRef: ElementRef,
    private renderer: Renderer2
  ) { }

  navigateToRoute(){
    this.router.navigate([this.routerLink],{skipLocationChange: false,  replaceUrl:true} );
  }

  navigateToB(event: MouseEvent): void {
    event.preventDefault();
    if (typeof this.routerLink === "string") {
      window.location.href = this.routerLink;
    }

  }

  public setVisible(isVisible: boolean): void {
    const nativeElement = this.elementRef.nativeElement;
    if (isVisible) {
      this.renderer.addClass(nativeElement, 'is-visible');
    } else {
      this.renderer.removeClass(nativeElement, 'is-visible');
    }
  }
}
