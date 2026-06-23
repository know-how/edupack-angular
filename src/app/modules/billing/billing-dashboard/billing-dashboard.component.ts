import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BillingService } from '../services/billing.service';
import { BillingAccount, Transaction } from '../interfaces/billing-account.interface';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-billing-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatButtonModule, MatIconModule],
  template: `
    <div class="row">
      <!-- Balance Card -->
      <div class="col-md-4">
        <mat-card class="balance-card">
          <mat-card-header>
            <mat-card-title>Current Balance</mat-card-title>
          </mat-card-header>
          <mat-card-content class="text-center p-4">
            <h1 class="balance-amount" [class.text-danger]="(account?.balance || 0) > 0">
              {{ account?.currency }} {{ account?.balance | number:'1.2-2' }}
            </h1>
            <p class="text-muted" *ngIf="(account?.balance || 0) > 0">Due Immediately</p>
            <p class="text-success" *ngIf="(account?.balance || 0) <= 0">No Outstanding Balance</p>
          </mat-card-content>
          <mat-card-actions align="end">
            <button mat-raised-button color="primary" (click)="payNow()">
              <mat-icon>payment</mat-icon> Pay Now
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <!-- Transaction History -->
      <div class="col-md-8">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Transaction History</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <table mat-table [dataSource]="transactions" class="w-100">
              
              <!-- Date Column -->
              <ng-container matColumnDef="date">
                <th mat-header-cell *matHeaderCellDef> Date </th>
                <td mat-cell *matCellDef="let t"> {{t.transactionDate | date}} </td>
              </ng-container>

              <!-- Description Column -->
              <ng-container matColumnDef="description">
                <th mat-header-cell *matHeaderCellDef> Description </th>
                <td mat-cell *matCellDef="let t"> {{t.description}} </td>
              </ng-container>

              <!-- Reference Column -->
              <ng-container matColumnDef="reference">
                <th mat-header-cell *matHeaderCellDef> Reference </th>
                <td mat-cell *matCellDef="let t"> {{t.reference}} </td>
              </ng-container>

              <!-- Amount Column -->
              <ng-container matColumnDef="amount">
                <th mat-header-cell *matHeaderCellDef> Amount </th>
                <td mat-cell *matCellDef="let t" [class.text-danger]="t.type === 'DEBIT'" [class.text-success]="t.type === 'CREDIT'">
                  {{ t.type === 'DEBIT' ? '-' : '+' }} {{ t.amount | number:'1.2-2' }}
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>

            <div *ngIf="transactions.length === 0" class="p-4 text-center text-muted">
              No transactions found.
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .balance-card {
      height: 100%;
    }
    .balance-amount {
      font-size: 3rem;
      font-weight: bold;
      margin: 20px 0;
    }
    .text-danger { color: #f44336; }
    .text-success { color: #4caf50; }
  `]
})
export class BillingDashboardComponent implements OnInit {
  account: BillingAccount | null = null;
  transactions: Transaction[] = [];
  displayedColumns: string[] = ['date', 'reference', 'description', 'amount'];

  // Mock Student ID for now (Should come from Auth/Context)
  studentId = 1;

  constructor(
    private billingService: BillingService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.loadAccountData();
  }

  loadAccountData() {
    this.billingService.getStudentAccount(this.studentId).subscribe({
      next: (acc) => {
        this.account = acc;
        if (acc.id) {
          this.loadTransactions(acc.id);
        }
      },
      error: (err) => {
        // Mock data if backend fails (for demo purposes if needed, otherwise handle error)
        console.error('Failed to load account', err);
        // this.notificationService.showError('Could not load billing account');
      }
    });
  }

  loadTransactions(accountId: number) {
    this.billingService.getTransactions(accountId).subscribe({
      next: (txs) => this.transactions = txs,
      error: (err) => console.error('Failed to load transactions', err)
    });
  }

  payNow() {
    this.notificationService.showInfo('Redirecting to Payment Gateway...');
  }
}
