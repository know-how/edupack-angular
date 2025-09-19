// --- ANGULAR CORE IMPORTS ---
import {Component, OnDestroy, OnInit} from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';

// --- RXJS OPERATOR IMPORTS ---
import { filter, map, mergeMap } from 'rxjs/operators';

// --- YOUR CUSTOM TYPE & COMPONENT IMPORTS ---
import { NavItem } from './nav-item/nav-item'; // Make sure this path is correct
import { AppNavItemComponent } from "./nav-item/nav-item.component";

// --- ANGULAR MATERIAL & OTHER IMPORTS ---
import { MatNavList } from "@angular/material/list";
import { NgForOf } from "@angular/common";
import { BrandingComponent } from "./branding.component";
import { MatAnchor } from "@angular/material/button";
import {Subject, takeUntil} from "rxjs";

@Component({
  selector: 'app-sidenav',
  standalone: true,
  // This imports array reflects what a modern, clean component would need
  imports: [       // Provides NgForOf, NgIf, etc.
    RouterLink,           // For routerLink directive
    MatNavList,
    AppNavItemComponent,  // Your custom component for each nav item
    BrandingComponent,    // Your branding/logo component
    MatAnchor,
    NgForOf
  ],
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.scss'
})
export class SidenavComponent implements OnInit, OnDestroy {

  public navItems: NavItem[] = [];
  // Use a Subject to automatically unsubscribe on component destruction
  private destroy$ = new Subject<void>();

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // --- PART 1: Proactive check on initial load ---
    // This ensures the menu loads on a page refresh.
    this.loadMenuForCurrentRoute();

    // --- PART 2: Subscription for subsequent navigations ---
    // This ensures the menu updates when the user clicks links.
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      // Automatically unsubscribe when the component is destroyed
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.loadMenuForCurrentRoute();
    });
  }

  ngOnDestroy(): void {
    // Complete the subject to trigger unsubscription
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Traverses the router state to find the deepest active route
   * and loads the menu data associated with it.
   */
  private loadMenuForCurrentRoute(): void {
    // Start with the root of the current router state
    let route = this.activatedRoute.root;

    // Traverse down to the last activated child route
    while (route.firstChild) {
      route = route.firstChild;
    }

    // Subscribe to this specific route's data observable
    route.data.pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.navItems = data['menu'] || [];
    });
  }
}
