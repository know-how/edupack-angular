import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
  Renderer2,
  signal,
  ViewEncapsulation
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { environment } from "../environments/environment.development";
import { AuthService } from "./core/auth/auth.service";
import { BackendHealthService } from "./core/connectivity/backend-health.service";
import { BackendStatusBannerComponent } from "./core/connectivity/backend-status-banner.component";
import { MatProgressBar } from "@angular/material/progress-bar";
import { AsyncPipe } from "@angular/common";
import { LoadingService } from "./core/auth/loading.service";
import { TabContainerComponent } from './core/tab-container-component/tab-container.component';


// import {LoadingService} from "./services/loading.service";

@Component({
  selector: 'app-root',
  encapsulation: ViewEncapsulation.None,
  imports: [
    RouterOutlet,
    MatProgressBar,
    BackendStatusBannerComponent,
  ],
  templateUrl: './app.component.html',
  //   template: `
  //       <div class="app-wrapper">
  //         <!-- Global Loading Bar -->
  // <!--        @if (loadingService.loading()) {-->
  // <!--          <mat-progress-bar mode="indeterminate" class="global-loading-bar"></mat-progress-bar>-->
  // <!--        }-->
  //
  //         <!-- Tab Container with RouterOutlet -->
  //         <app-tab-container></app-tab-container>
  //
  //         <!-- Modal Container -->
  // <!--        <app-modal-container></app-modal-container>-->
  //       </div>
  //     `,
  styleUrl: './app.component.scss',
  // styles: [`
  //     .app-wrapper {
  //       height: 100vh;
  //       display: flex;
  //       flex-direction: column;
  //       overflow: hidden;
  //     }
  //
  //     .global-loading-bar {
  //       position: fixed;
  //       top: 0;
  //       left: 0;
  //       right: 0;
  //       z-index: 10000;
  //     }
  //   `],

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit, OnDestroy {
  authSvc = inject(AuthService);
  private backendHealth = inject(BackendHealthService);
  isExpanded = signal(true);
  isShowing = signal(false);
  sidenavBgImageUrl = `${environment.publicUrl}/images/sidebar-2.jpg`;
  public loadingService = inject(LoadingService);
  currentPage = signal<string | null>(null);

  private backgroundImages: string[] = [
    'assets/images/backgrounds/sunset.jpg',
    'assets/images/backgrounds/mountain.jpg',
    'assets/images/backgrounds/river.jpg',
    'assets/images/backgrounds/river-2.jpg'
    // Add as many image paths as you like
  ];
  private changeInterval = 8000; // Increased to 8 seconds for a more subtle feel
  private animationDuration = '20s'; // Long duration for a very slow, smooth effect


  // NEW: List of available animation keyframe names from our CSS
  private animationNames: string[] = [
    'kenburns-zoom-in',
    'kenburns-zoom-out',
    'kenburns-pan-right',
    'kenburns-pan-left'
  ];

  // --- State Management ---
  private currentIndex = 0;
  private intervalId: any;
  private isBeforeVisible = true;
  private styleTag: HTMLStyleElement;

  constructor(
    private renderer: Renderer2,
    // public loadingService: LoadingService
  ) {
    this.styleTag = this.renderer.createElement('style');
    this.styleTag.id = 'dynamic-bg-style';
  }

  navigateTo(page: string): void {
    this.loadingService.startLoading();
    // Simulate a network delay
    setTimeout(() => {
      this.currentPage.set(page);
      this.loadingService.stopLoading();
    }, 1500); // 1.5 seconds delay
  }

  ngOnInit(): void {
    this.backendHealth.start();
    this.renderer.appendChild(document.head, this.styleTag);
    this.renderer.addClass(document.body, 'body-bg');
    this.updateBackgrounds(true);
    this.intervalId = setInterval(() => this.changeBackground(), this.changeInterval);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    this.renderer.removeClass(document.body, 'body-bg');
    this.renderer.removeChild(document.head, this.styleTag);
  }

  private changeBackground(): void {
    this.currentIndex = (this.currentIndex + 1) % this.backgroundImages.length;
    this.updateBackgrounds();
  }

  private updateBackgrounds(isInitial = false): void {
    const imageUrl = this.backgroundImages[this.currentIndex];

    // NEW: Pick a random animation for the new image
    const randomAnimationName = this.animationNames[Math.floor(Math.random() * this.animationNames.length)];

    let newCss = '';

    // Determine which pseudo-element is fading IN and which is fading OUT
    const fadeInSelector = this.isBeforeVisible && !isInitial ? '.body-bg::after' : '.body-bg::before';
    const fadeOutSelector = this.isBeforeVisible && !isInitial ? '.body-bg::before' : '.body-bg::after';

    if (isInitial) {
      // On first load, just set and fade in the ::before element
      newCss = `
        .body-bg::before {
          background-image: url(${imageUrl});
          animation: ${randomAnimationName} ${this.animationDuration} ease-in-out infinite alternate;
          opacity: 1;
        }
      `;
    } else {
      // For subsequent changes, fade one in while fading the other out
      newCss = `
        ${fadeInSelector} {
          background-image: url(${imageUrl});
          animation: ${randomAnimationName} ${this.animationDuration} ease-in-out infinite alternate;
          opacity: 1;
        }
        ${fadeOutSelector} {
          opacity: 0;
          animation: none; /* Stop animation on the hidden layer for performance */
        }
      `;
    }

    this.styleTag.innerHTML = newCss;

    // Toggle the state for the next cycle
    if (!isInitial) {
      this.isBeforeVisible = !this.isBeforeVisible;
    }
  }

  mouseenter() {
    if (!this.isExpanded()) {
      this.isShowing.set(true);
    }
  }

  mouseleave() {
    if (!this.isExpanded()) {
      this.isShowing.set(false);
    }
  }

  toggleExpanded(emittedIsExpanded: boolean) {
    this.isExpanded.set(emittedIsExpanded);
  }
}
