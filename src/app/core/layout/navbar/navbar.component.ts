import {Component, EventEmitter, inject, Input, input, Output, output, ViewEncapsulation} from '@angular/core';
import {LanguageSelectComponent} from "./components/language-select/language-select.component";
import {MatAnchor, MatButton, MatIconButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {MatToolbar} from "@angular/material/toolbar";
import {TranslateModule} from "@ngx-translate/core";
import {MatDialog} from "@angular/material/dialog";
import {RouterLink} from "@angular/router";
import {MatMenu, MatMenuItem, MatMenuTrigger} from "@angular/material/menu";
import {MatBadge} from "@angular/material/badge";
import {NgIf, NgOptimizedImage} from "@angular/common";
import {AuthService} from "../../auth/auth.service";
// import {TablerIconComponent} from "angular-tabler-icons";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    LanguageSelectComponent,
    MatButton,
    MatIcon,
    MatIconButton,
    MatToolbar,
    TranslateModule,
    RouterLink,
    MatAnchor,
    MatMenuItem,
    MatMenu,
    MatMenuTrigger,
    MatBadge,
    NgIf,
    NgOptimizedImage,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class NavbarComponent {
  private readonly authSvc = inject(AuthService);
  @Input() showToggle = true;
  @Input() toggleChecked = false;
  @Output() toggleMobileNav = new EventEmitter<void>();
  @Output() toggleMobileFilterNav = new EventEmitter<void>();
  @Output() toggleCollapsed = new EventEmitter<void>();

  showFiller = false;
  constructor(public dialog: MatDialog) {
  }

  logout(){
    this.authSvc.logout();
  }
}
