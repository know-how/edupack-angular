import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { PayrollDeductionService, PayrollContributionService } from '../services';
import {EmployeeMiniInterface, PayrollContributionInterface, PayrollDeductionInterface} from './interfaces';
import { EmployeeInterface } from '../hr/interfaces';
import { AssignedEmployeeResponse } from './interfaces';

@Injectable({
  providedIn: 'root',
})
export class PayrollDataService {
  private readonly deductionService = inject(PayrollDeductionService);
  private readonly contributionService = inject(PayrollContributionService);

  getAssignedEmployees(payComponentId: number): Observable<AssignedEmployeeResponse> {
    return this.deductionService.getAssignedEmployees(payComponentId).pipe(
      catchError(() => of(null)),
      switchMap((deductionEmployees: EmployeeInterface[] | null) => { // Be explicit about the incoming type
        console.log(deductionEmployees)
        // Check if the result is an array
        if (Array.isArray(deductionEmployees) && deductionEmployees.length > 0) {

          // THE FIX: Filter the array to only include employees with a valid ID.
          // The 'emp.id != null' check handles both null and undefined.
          const validEmployees = deductionEmployees.filter(emp => emp.id != null);

          // Only proceed if there are any valid employees left after filtering
          if (validEmployees.length > 0) {
            // Since we filtered, we can now safely cast this to the required type.
            return of({ type: 'Deduction' as const, employees: validEmployees as EmployeeMiniInterface[] });
          }
        }

        // If not an array or empty/invalid, proceed to the contributions service.
        return this.contributionService.getAssignedEmployees(payComponentId).pipe(
          catchError(() => of(null)),
          map((contributionEmployees: EmployeeInterface[] | null) => { // Be explicit here too

            if (Array.isArray(contributionEmployees) && contributionEmployees.length > 0) {

              // THE FIX: Apply the same robust filter here.
              const validEmployees = contributionEmployees.filter(emp => emp.id != null);

              if (validEmployees.length > 0) {
                return { type: 'Contribution' as const, employees: validEmployees as EmployeeMiniInterface[] };
              }
            }

            // If it's not an array or is empty/invalid, return the 'None' state.
            return { type: 'None' as const, employees: [] };
          })
        );
      })
    );
  }

  /**
   * Checks if a specific employee is assigned to a pay component as either a deduction or a contribution.
   * This function sequentially checks the deduction service, then the contribution service.
   * @param payComponentId The ID of the payroll pay component.
   * @param employeeId The ID of the employee to check for.
   * @returns An Observable that emits the type of assignment ('Deduction', 'Contribution', or 'None')
   * and a list of the assigned employee(s).
   */
  getEmployeeContributionAndDeduction(payComponentId: number, employeeId: number): Observable<PayrollDeductionInterface | PayrollContributionInterface | null> {
    // First, try to get a deduction for the specific employee and component.
    return this.deductionService.getDeductionByComponentAndEmployee(payComponentId, employeeId).pipe(
      // If a deduction record is found, we map it to the expected response format and return.
      switchMap((deduction: PayrollDeductionInterface | null) => {
        if (deduction) {
          return of(deduction);
        } else {
          // If no deduction record is found, proceed to check for a contribution.
          // The `switchMap` here ensures this happens only after the first call completes.
          return this.contributionService.getContributionByComponentAndEmployee(payComponentId, employeeId).pipe(
            switchMap((contribution: PayrollContributionInterface | null) => {
              if (contribution) {
                return of(contribution);
              } else {
                // If neither is found, return the 'None' state.
                return of(null);
              }
            }),
            // Catch any errors from the contribution service and return 'None'.
            catchError(() => of(null))
          );
        }
      }),
      catchError(() => of(null))
    );
  }

  /**
   * Saves or updates a contribution or deduction based on the component type.
   * @param data The form data containing the amount, type, and other details.
   * @returns An Observable indicating the success or failure of the save operation.
   */
  saveContributionDeduction(data: any): Observable<any> {
    const { componentType, ...rest } = data;

    if (componentType === 'Deduction') {
      // Create a PayrollDeductionInterface object from the form data
      const deductionData: PayrollDeductionInterface = {
        amount: rest.amount,
        startDate: rest.startDate,
        endDate: rest.endDate,
        isRecurring: rest.isRecurring,
        // Add other properties as needed
      };
      return this.deductionService.update(data.id,deductionData);
    } else if (componentType === 'Contribution') {
      // Create a PayrollContributionInterface object from the form data
      const contributionData: PayrollContributionInterface = {
        employeeAmount: rest.amount,
        companyAmount: rest.companyAmount,
        startDate: rest.startDate,
        endDate: rest.endDate,
        isRecurring: rest.isRecurring,
        // Add other properties as needed
      };
      return this.contributionService.update(data.id,contributionData);
    }

    // Return an error if the componentType is not recognized
    return new Observable(subscriber => {
      subscriber.error(new Error('Invalid component type provided for saving.'));
    });
  }
}
