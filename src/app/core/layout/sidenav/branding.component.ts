import { Component } from '@angular/core';

@Component({
  selector: 'app-branding',
  template: `
    <div class="branding">
      <a href="/">
        <img
          src="./assets/images/logos/edupack-logo-dark.png"
          height="44"
          class="align-middle m-2"
          alt="Edupack - School Management ERP"
        />
      </a>
    </div>
  `,
  standalone: true
})
export class BrandingComponent {
  constructor() {}
}
