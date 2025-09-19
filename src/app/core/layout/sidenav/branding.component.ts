import { Component } from '@angular/core';

@Component({
  selector: 'app-branding',
  template: `
    <div class="branding">
      <a href="/">
        <img
          src="./assets/images/logos/edupack-logo-no-bg.png"
          height="50"
          class="align-middle m-2"
          alt="logo"
        />
      </a>
    </div>
  `,
  standalone: true
})
export class BrandingComponent {
  constructor() {}
}
