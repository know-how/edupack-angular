import {Component, Input} from '@angular/core';
import {ModuleList} from "./ModuleList";
import {MatCard, MatCardContent} from "@angular/material/card";
import {Router, RouterLink} from "@angular/router";

@Component({
  selector: 'app-card-list',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    RouterLink
  ],
  templateUrl: './card-list.component.html',
  styleUrl: './card-list.component.scss'
})
export class CardListComponent {
  @Input() module: ModuleList | any;
  @Input() routerLink: string | undefined;

  constructor(private router: Router) { }

  navigateToRoute(){
    this.router.navigate([this.routerLink],{skipLocationChange: false,  replaceUrl:true} );
  }

  navigateToB(event: MouseEvent): void {
    event.preventDefault();
    if (typeof this.routerLink === "string") {
      window.location.href = this.routerLink;
    }

  }
}
