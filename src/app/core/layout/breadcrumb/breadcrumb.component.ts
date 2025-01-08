import {Component, Input, OnInit} from '@angular/core';
import {NavItem} from "../sidenav/nav-item/nav-item";

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss'
})
export class BreadcrumbComponent implements OnInit{
  @Input() name: string | undefined;
  ngOnInit(): void {
  }
}
