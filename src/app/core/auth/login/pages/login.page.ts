import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatAnchor, MatButton} from "@angular/material/button";
import {MatCard, MatCardContent, MatCardTitle} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {AuthService} from "../../auth.service";
import {Login} from "../interfaces";
import {takeUntilDestroyed} from "@angular/core/rxjs-interop";
import {RouterLink} from "@angular/router";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatSidenavContainer} from "@angular/material/sidenav";
import {NgIf} from "@angular/common";

@Component({
    selector: 'app-login',
    imports: [
        MatButton,
        MatCard,
        MatCardContent,
        MatCardTitle,
        MatFormField,
        MatInput,
        ReactiveFormsModule,
        RouterLink,
        MatLabel,
        MatCheckbox,
        MatAnchor,
        MatSidenavContainer,
        NgIf
    ],
    templateUrl: './login.page.html',
    styleUrl: './login.page.scss'
})
export class LoginPage implements OnInit {
  private readonly authSvc = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  loginForm!: FormGroup;
  errorMessage: string | null = null;

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required/*, Validators.email*/]],
      password: ['', Validators.required]
    });
  }

  onLoginFormSubmitted() {
    if (!this.loginForm.valid) {
      return;
    }

    this.authSvc.login(this.loginForm.value as Login).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      error: (error) => {
        console.log(error)
        // check if error has message property
        if (error.error && error.error.message) {
          this.errorMessage = error.error.message;
        } else{
          this.errorMessage = 'An error has ocurred';
        }

      }
    });
  }
}
