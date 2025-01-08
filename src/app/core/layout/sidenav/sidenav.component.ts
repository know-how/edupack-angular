import {Component, inject, input, OnInit, signal} from '@angular/core';
import {MatListItem, MatNavList} from "@angular/material/list";
import {MatIcon} from "@angular/material/icon";
import {NgClass, NgForOf} from "@angular/common";
import {RouterLink, RouterLinkActive} from "@angular/router";
import {TranslateModule} from "@ngx-translate/core";
import {NavService} from "../../../services/nav.service";
import {AppNavItemComponent} from "./nav-item/nav-item.component";
import {BrandingComponent} from "./branding.component";
import {MatAnchor} from "@angular/material/button";
import {NAV_ITEMS} from "./nav-items.token";

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [
    MatNavList,
    MatListItem,
    MatIcon,
    NgClass,
    RouterLink,
    TranslateModule,
    RouterLinkActive,
    AppNavItemComponent,
    NgForOf,
    BrandingComponent,
    MatAnchor
  ],
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.scss'
})
export class SidenavComponent implements OnInit{
  // navItems = navItems;
  navItems = inject(NAV_ITEMS);
  // Inject using the token
  constructor(public navService: NavService) {
  }

  ngOnInit(): void {}
}
