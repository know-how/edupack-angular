import { Component } from '@angular/core';
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";


@Component({
  selector: 'app-landingpage',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './landingpage.component.html',
  styleUrls: ['./landingpage.component.scss']
})
export class LandingpageComponent {
  currentYear = new Date().getFullYear();

  galleryItems = [
    { image: '/assets/images/gallery/gallery-1.jpg', title: 'Graduation Day' },
    { image: '/assets/images/gallery/gallery-2.jpg', title: 'Science Fair' },
    { image: '/assets/images/gallery/gallery-3.jpg', title: 'Library Study Session' },
    { image: '/assets/images/gallery/gallery-4.jpg', title: 'Sports Championship' },
    { image: '/assets/images/gallery/gallery-5.jpg', title: 'Art Exhibition' },
    { image: '/assets/images/gallery/gallery-6.jpg', title: 'Campus Green' },
  ];

  newsItems = [
    {
      image: '/assets/images/news/news-1.jpg',
      category: 'Academics',
      date: 'Oct 26, 2023',
      title: 'University Launches New AI and Data Science Program'
    },
    {
      image: '/assets/images/news/news-2.jpg',
      category: 'Campus Life',
      date: 'Oct 22, 2023',
      title: 'Annual Founders Day Celebrated with Grand Festivities'
    },
    {
      image: '/assets/images/news/news-3.jpg',
      category: 'Research',
      date: 'Oct 18, 2023',
      title: 'Breakthrough in Renewable Energy Research by Engineering Dept.'
    },
  ];
}
