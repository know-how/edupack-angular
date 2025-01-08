import {Component, OnInit, ViewChild} from '@angular/core';
import {RouterLink} from '@angular/router';
import {NavbarComponent} from "../../core/layout/navbar/navbar.component";
import {MatSidenav, MatSidenavContainer, MatSidenavModule} from "@angular/material/sidenav";
import {CardListComponent} from "./card-list/card-list.component";
import {Subscription} from "rxjs";
import { BreakpointObserver } from '@angular/cdk/layout';
import {AppNavItemComponent} from "../../core/layout/sidenav/nav-item/nav-item.component";
import {NgForOf, NgIf} from "@angular/common";
import {moduleList} from "./module-list";
import {BreadcrumbComponent} from "../../core/layout/breadcrumb/breadcrumb.component";
import {MatCard} from "@angular/material/card";

const MOBILE_VIEW = 'screen and (max-width: 768px)';
const TABLET_VIEW = 'screen and (min-width: 769px) and (max-width: 1024px)';
const MONITOR_VIEW = 'screen and (min-width: 1024px)';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    NavbarComponent,
    CardListComponent,
    MatSidenavContainer,
    MatSidenavModule,
    AppNavItemComponent,
    NgForOf,
    BreadcrumbComponent,
    NgIf,
    MatCard
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements  OnInit{
  @ViewChild('leftsidenav')
  public sidenav: MatSidenav | any;

  modules = moduleList;

  //get options from service
  private layoutChangesSubscription = Subscription.EMPTY;
  private isMobileScreen = false;
  private isContentWidthFixed = true;
  private isCollapsedWidthFixed = false;
  private htmlElement!: HTMLHtmlElement;

  constructor(private breakpointObserver: BreakpointObserver) {
    this.htmlElement = document.querySelector('html')!;
    this.layoutChangesSubscription = this.breakpointObserver
      .observe([MOBILE_VIEW, TABLET_VIEW, MONITOR_VIEW])
      .subscribe((state) => {
        // SidenavOpened must be reset true when layout changes

        this.isMobileScreen = state.breakpoints[MOBILE_VIEW];

        this.isContentWidthFixed = state.breakpoints[MONITOR_VIEW];
      });
  }

  ngOnInit(): void {
  }

  get isOver(): boolean {
    return this.isMobileScreen;
  }

  ngOnDestroy() {
    this.layoutChangesSubscription.unsubscribe();
  }

  toggleCollapsed() {
    this.isContentWidthFixed = false;
  }

  onSidenavClosedStart() {
    this.isContentWidthFixed = false;
  }

  onSidenavOpenedChange(isOpened: boolean) {
    this.isCollapsedWidthFixed = !this.isOver;
  }

}
