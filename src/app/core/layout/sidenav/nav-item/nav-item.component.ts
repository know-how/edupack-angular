import {Component, Input, OnChanges, OnInit} from '@angular/core';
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
    ]
})
export class AppNavItemComponent implements OnInit, OnChanges  {
  @Input() item!: NavItem;
  @Input() depth = 0;

  public expanded = false;

  constructor(public navService: NavService, public router: Router) {}

  ngOnInit(): void {
    // Automatically expand the menu if the current route is a child of this item
    if (this.item.children && this.item.children.length > 0) {
      if (this.item.children.some(child => child.route && this.router.isActive(child.route, true))) {
        this.expanded = true;
      }
    }
  }

  ngOnChanges() {
    this.navService.currentUrl.subscribe((url: string) => {
      if (this.item.route && url) {
      }
    });
  }

  onItemSelected(item: NavItem): void {
    // If the item has children, expand/collapse it
    if (item.children && item.children.length) {
      this.expanded = !this.expanded;
    }
    // If the item has a route and no children, navigate
    else if (item.route) {
      this.router.navigate([item.route]);
    }

    if (!item.children || !item.children.length) {
      this.router.navigate([item.route]);
    }

    // scroll
    document.querySelector('.page-wrapper')?.scroll({
      top: 0,
      left: 0,
    });
  }

  // Check if the item or any of its children are the active route
  isActive(): boolean {
    if (this.item.route && this.router.isActive(this.item.route, true)) {
      return true;
    }
    if (this.item.children && this.item.children.length > 0) {
      return this.item.children.some(child => child.route && this.router.isActive(child.route, true));
    }
    return false;
  }

  protected readonly Object = Object;
}
