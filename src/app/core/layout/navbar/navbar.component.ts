import {Component, EventEmitter, inject, Input, input, Output, output, ViewEncapsulation} from '@angular/core';
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {MatToolbar} from "@angular/material/toolbar";
import {TranslateModule} from "@ngx-translate/core";
import {MatDialog} from "@angular/material/dialog";
import {MatMenu, MatMenuItem, MatMenuTrigger} from "@angular/material/menu";
import {NgIf} from "@angular/common";
import {AuthService} from "../../auth/auth.service";
import {LanguageSelectComponent} from "./components/language-select/language-select.component";
// import {TablerIconComponent} from "angular-tabler-icons";

@Component({
    selector: 'app-navbar',
    imports: [
        MatButton,
        MatIcon,
        MatIconButton,
        MatToolbar,
        TranslateModule,
        MatMenuItem,
        MatMenu,
        MatMenuTrigger,
        NgIf,
        LanguageSelectComponent,
    ],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss',
    encapsulation: ViewEncapsulation.None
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
