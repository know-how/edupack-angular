import { Component, Input, OnChanges } from '@angular/core';
import { NavItem } from './nav-item';
import { Router } from '@angular/router';
import { NavService } from '../../../../services/nav.service';
import {NgClass, NgForOf, NgIf} from "@angular/common";
import {MatListItem, MatListItemIcon, MatListSubheaderCssMatStyler, MatNavList} from "@angular/material/list";
import {MatIcon} from "@angular/material/icon";

@Component({
  selector: 'app-nav-item',
  templateUrl: './nav-item.component.html',
  styleUrls: [],
  imports: [
    NgIf,
    MatListItemIcon,
    MatListItem,
    NgClass,
    MatListSubheaderCssMatStyler,
    MatIcon,
    MatNavList,
    NgForOf
  ],
  standalone: true
})
export class AppNavItemComponent implements OnChanges {
  @Input() item: NavItem | any;
  @Input() depth: number = 0;

  constructor(public navService: NavService, public router: Router) {

  }

  ngOnChanges() {
    this.navService.currentUrl.subscribe((url: string) => {
      if (this.item.route && url) {
      }
    });
  }

  onItemSelected(item: NavItem) {
    if (!item.children || !item.children.length) {
      this.router.navigate([item.route]);
    }

    // scroll
    document.querySelector('.page-wrapper')?.scroll({
      top: 0,
      left: 0,
    });
  }
}
