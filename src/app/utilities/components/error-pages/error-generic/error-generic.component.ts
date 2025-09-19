import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, RouterLink} from "@angular/router";
import {MatAnchor} from "@angular/material/button";

@Component({
  selector: 'app-error-generic',
  standalone: true,
  imports: [
    RouterLink,
    MatAnchor
  ],
  templateUrl: './error-generic.component.html',
  styleUrl: './error-generic.component.scss'
})
export class ErrorGenericComponent implements OnInit{
  title = 'An Error Occurred';
  message = 'Something went wrong. Please try again later.';
  iconClass = 'ti-alert';
  buttonText = 'Return Home';
  buttonLink = '/home';
  buttonIconClass = 'ti-home';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Read configuration data from the route
    this.route.data.subscribe(data => {
      this.title = data['title'] || this.title;
      this.message = data['message'] || this.message;
      this.iconClass = data['iconClass'] || this.iconClass;
      this.buttonText = data['buttonText'] || this.buttonText;
      this.buttonLink = data['buttonLink'] || this.buttonLink;
      this.buttonIconClass = data['buttonIconClass'] || this.buttonIconClass;
    });
  }
}
