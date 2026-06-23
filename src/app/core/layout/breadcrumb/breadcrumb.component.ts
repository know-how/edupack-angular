import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss'
})
export class BreadcrumbComponent implements OnInit {
  @Input() title: string = '';
  @Input() breadcrumb: string[] = [];

  // Backward compatibility alias if needed, or just unused
  @Input() name: string | undefined;

  ngOnInit(): void {
    if (this.name && !this.title) {
      this.title = this.name;
    }
  }
}
