import { Component } from '@angular/core';
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-error500',
  standalone: true,
  imports: [
    MatButton
  ],
  templateUrl: './error500.component.html',
  styleUrl: './error500.component.scss'
})
export class Error500Component {
  // No longer need to inject Location service in the constructor
  constructor() {}

  /**
   * Tries to navigate to the previous page using the browser's History API.
   * If there's no previous page in the history, it reloads the current page.
   */
  tryAgain(): void {
    // Check if there is a back location in the browser's session history
    if (window.history.length > 1) {
      // Use the standard browser API to go back
      window.history.back();
    } else {
      // Fallback to reloading the page if there is no history to go back to
      window.location.reload();
    }
  }
}
