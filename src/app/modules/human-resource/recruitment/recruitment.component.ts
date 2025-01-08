import {Component, OnDestroy, OnInit} from '@angular/core';
import {filter, Subscription} from "rxjs";
import {NavigationEnd, Router} from "@angular/router";

@Component({
  selector: 'app-recruitment',
  standalone: true,
  imports: [],
  templateUrl: './recruitment.component.html',
  styleUrl: './recruitment.component.scss'
})
export class RecruitmentComponent implements OnInit, OnDestroy{
  private routerSubscription: Subscription | undefined;
  constructor(private router: Router) {
  }

  ngOnInit(): void {
    this.routerSubscription = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.loadData(); // Load data on navigation
    });
  }

  ngOnDestroy(): void {
    if(this.routerSubscription){
      this.routerSubscription.unsubscribe();
    }
  }

  loadData(): void {
    console.log('Component is loading Data');
  }

}
