import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {BreadcrumbComponent} from "../../core/layout/breadcrumb/breadcrumb.component";
import {CardListComponent} from "../home/card-list/card-list.component";
import {Dir} from "@angular/cdk/bidi";
import {MatSidenav, MatSidenavContainer, MatSidenavContent} from "@angular/material/sidenav";
import {NavbarComponent} from "../../core/layout/navbar/navbar.component";
import {NgForOf, NgIf} from "@angular/common";
import {BreakpointObserver} from "@angular/cdk/layout";
import {filter, Subscription} from "rxjs";
import {hrModuleList} from "./human-resource-module-list";
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {SearchableTableComponent} from "../../utilities/components/searchable-table/searchable-table.component";
import {NavigationEnd, Router} from "@angular/router";

const MOBILE_VIEW = 'screen and (max-width: 768px)';
const TABLET_VIEW = 'screen and (min-width: 769px) and (max-width: 1024px)';
const MONITOR_VIEW = 'screen and (min-width: 1024px)';

@Component({
    selector: 'app-human-resource',
    templateUrl: './human-resource.component.html',
    styleUrl: './human-resource.component.scss',
    standalone: false
})
export class HumanResourceComponent implements  OnInit, OnDestroy{
  @ViewChild('leftsidenav')
  public sidenav: MatSidenav | any;
  private routerSubscription: Subscription | undefined;

  modules = hrModuleList;

  private layoutChangesSubscription = Subscription.EMPTY;
  private isMobileScreen = false;
  private isContentWidthFixed = true;
  private isCollapsedWidthFixed = false;
  private htmlElement!: HTMLHtmlElement;

  constructor(private breakpointObserver: BreakpointObserver,private router: Router) {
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
    this.routerSubscription = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.loadData(); // Load data on navigation
    });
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

  // ngOnDestroy(): void {
  //   if(this.routerSubscription){
  //     this.routerSubscription.unsubscribe();
  //   }
  // }


  loadData(): void {
    console.log('Component is loading Data');
  }
}
