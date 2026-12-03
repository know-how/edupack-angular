import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { NotificationService } from '../../../core/services/notification.service';
import { StudentAccountService } from '../../billing/services/billing.service';
import { ReceiptingService } from '../services/receipting.service';
import { StudentAccount } from '../../billing/interfaces/billing.interfaces';

@Component({
    selector: 'app-payment-processing',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatIconModule
    ],
    template: `
    <div class="row">
      <!-- Student Search & Balance -->
      <div class="col-md-5">
        <mat-card class="mb-3">
          <mat-card-header>
            <mat-card-title>1. Find Student</mat-card-title>
          </mat-card-header>
          <mat-card-content class="p-3">
            <div class="d-flex">
              <mat-form-field appearance="outline" class="w-100 me-2">
                <mat-label>Student ID / Number</mat-label>
                <input matInput #studentIdInput>
              </mat-form-field>
              <button mat-raised-button color="primary" class="h-100 mt-1" 
                      (click)="findStudent(studentIdInput.value)">
                Find
              </button>
            </div>

            <div *ngIf="account" class="mt-3 p-3 bg-light rounded text-center">
              <h5>Student Account</h5>
              <h1>{{ account.accountNumber }}</h1>
              <p class="mb-0"><strong>Status:</strong> {{ account.status }} · <strong>Currency:</strong> {{ account.currency }}</p>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Payment Form -->
      <div class="col-md-7">
        <mat-card>
          <mat-card-header>
            <mat-card-title>2. Process Payment</mat-card-title>
          </mat-card-header>
          <mat-card-content class="p-3">
            <form [formGroup]="paymentForm" (ngSubmit)="processPayment()">
              
              <div class="row">
                <div class="col-md-6">
                  <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Amount</mat-label>
                    <input matInput type="number" formControlName="amount">
                  </mat-form-field>
                </div>
                <div class="col-md-6">
                  <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Currency</mat-label>
                    <mat-select formControlName="currency">
                      <mat-option value="USD">USD</mat-option>
                      <mat-option value="ZWL">ZWL</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6">
                  <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Payment Method</mat-label>
                    <mat-select formControlName="paymentMethod">
                      <mat-option value="CASH">Cash</mat-option>
                      <mat-option value="TRANSFER">Bank Transfer</mat-option>
                      <mat-option value="ECOCASH">EcoCash</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>
                <div class="col-md-6">
                  <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Reference / Receipt No.</mat-label>
                    <input matInput formControlName="reference">
                  </mat-form-field>
                </div>
              </div>

              <mat-form-field appearance="outline" class="w-100">
                <mat-label>Description / Notes</mat-label>
                <textarea matInput formControlName="description"></textarea>
              </mat-form-field>

              <div class="d-flex justify-content-end mt-2">
                <button mat-raised-button color="accent" type="submit" 
                        [disabled]="paymentForm.invalid || !account">
                  <mat-icon>save</mat-icon> Process Payment
                </button>
              </div>

            </form>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `
})
export class PaymentProcessingComponent {

    paymentForm: FormGroup;
    account: StudentAccount | null = null;

    constructor(
        private fb: FormBuilder,
        private billingService: StudentAccountService,
        private receiptingService: ReceiptingService,
        private notificationService: NotificationService
    ) {
        this.paymentForm = this.fb.group({
            amount: [0, [Validators.required, Validators.min(1)]],
            currency: ['USD', Validators.required],
            paymentMethod: ['CASH', Validators.required],
            reference: ['', Validators.required],
            description: ['Tuition Payment']
        });
    }

    findStudent(studentId: string) {
        if (!studentId) return;

        this.billingService.byStudent(Number(studentId)).subscribe({
            next: (acc) => {
                this.account = acc;
                this.notificationService.showSuccess('Student Account Found');
            },
            error: () => this.notificationService.showError('Account not found')
        });
    }

    processPayment() {
        if (this.paymentForm.invalid || !this.account) return;

        const paymentData = {
            studentAccountId: this.account.id as number,
            receiptDate: new Date().toISOString().slice(0, 10),
            currency: this.paymentForm.value.currency,
            totalAmount: this.paymentForm.value.amount,
            paymentMethod: this.paymentForm.value.paymentMethod,
            paymentReference: this.paymentForm.value.reference,
            remarks: this.paymentForm.value.description,
            payerName: this.account.accountNumber
        };

        this.receiptingService.capture(paymentData).subscribe({
            next: () => {
                this.notificationService.showSuccess('Payment Processed Successfully');
                this.paymentForm.reset({ currency: 'USD', paymentMethod: 'CASH' });
                // Refresh account
                this.findStudent(String(this.account?.studentId ?? ''));
            },
            error: () => this.notificationService.showError('Failed to process payment')
        });
    }
}
