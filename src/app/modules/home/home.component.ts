import {Component, OnInit, ViewChild, ViewEncapsulation} from '@angular/core';
import {RouterLink} from '@angular/router';
import {NavbarComponent} from "../../core/layout/navbar/navbar.component";
import {MatSidenav, MatSidenavContainer, MatSidenavModule} from "@angular/material/sidenav";
import {CardListComponent} from "./card-list/card-list.component";
import {Subscription} from "rxjs";
import { BreakpointObserver } from '@angular/cdk/layout';
import {NgForOf, NgIf, TitleCasePipe} from "@angular/common";
import {moduleList} from "./module-list";
import {BreadcrumbComponent} from "../../core/layout/breadcrumb/breadcrumb.component";

const MOBILE_VIEW = 'screen and (max-width: 768px)';
const TABLET_VIEW = 'screen and (min-width: 769px) and (max-width: 1024px)';
const MONITOR_VIEW = 'screen and (min-width: 1024px)';

@Component({
    selector: 'app-home',
    imports: [
        NavbarComponent,
        CardListComponent, // Make sure CardListComponent is imported
        MatSidenavContainer,
        MatSidenavModule,
        NgForOf,
        BreadcrumbComponent,
        TitleCasePipe,
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss',
    // IMPORTANT: This allows the .pageWrapper styles to apply correctly from this component's SCSS.
    // Alternatively, move the .pageWrapper styles to your global styles.scss file.
    encapsulation: ViewEncapsulation.None
})
export class HomeComponent implements OnInit {
  @ViewChild('leftsidenav')
  public sidenav: MatSidenav | any;

  // This holds your original flat list of modules.
  modules = moduleList;

  // NEW: This will hold the modules grouped by category.
  groupedModules: { [key: string]: any[] } = {};

  // NEW: Helper to allow using Object.keys in the template.
  objectKeys = Object.keys;

  private layoutChangesSubscription = Subscription.EMPTY;
  private isMobileScreen = false;
  private isContentWidthFixed = true;
  private isCollapsedWidthFixed = false;

  constructor(private breakpointObserver: BreakpointObserver) {
    this.layoutChangesSubscription = this.breakpointObserver
      .observe([MOBILE_VIEW, TABLET_VIEW, MONITOR_VIEW])
      .subscribe((state) => {
        this.isMobileScreen = state.breakpoints[MOBILE_VIEW];
        this.isContentWidthFixed = state.breakpoints[MONITOR_VIEW];
      });
  }

  ngOnInit(): void {
    // NEW: Add the grouping logic here.
    this.groupedModules = this.modules.reduce((acc, module) => {
      const category = module.category;
      if (category) {
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(module);
      }

      return acc;
    }, {} as { [key: string]: any[] });

    console.log(this.groupedModules);
  }

  // --- Your existing methods ---
  get isOver(): boolean { return this.isMobileScreen; }
  ngOnDestroy() { this.layoutChangesSubscription.unsubscribe(); }
  toggleCollapsed() { this.isContentWidthFixed = false; }
  onSidenavClosedStart() { this.isContentWidthFixed = false; }
  onSidenavOpenedChange(isOpened: boolean) { this.isCollapsedWidthFixed = !this.isOver; }
}
