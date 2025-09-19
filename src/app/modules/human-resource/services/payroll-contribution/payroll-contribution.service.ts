import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollContributionInterface, PayrollDeductionInterface} from "../../payroll/interfaces";
import {catchError} from "rxjs/operators";
import {
  ContributionDeductionEmployeeBatchInterface
} from "../../payroll/interfaces/ContributionDeductionEmployeeBatchInterface";
import {HttpErrorResponse} from "@angular/common/http";
import {Observable} from "rxjs";
import {EmployeeInterface} from "../../hr/interfaces";
import {
  ContributionDeductionRemoveBatchInterface
} from "../../payroll/interfaces/ContributionDeductionRemoveBatchInterface";

@Injectable({
  providedIn: 'root'
})
export class PayrollContributionService extends BaseCrudService<PayrollContributionInterface, {  }, {}>{

  protected override endpoint = '/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payroll-contributions-pageable',
    create: 'create-contribution',
    update: 'update-contribution',
    findById: 'get-contribution-by-id',
    findAll: 'all-contributions',
    delete: 'delete-contribution',
    softDelete: 'soft-delete-contribution',
  };

  constructor() {
    super();
  }

  assignBatchEmployees(batchCommand: ContributionDeductionEmployeeBatchInterface): Observable<string | HttpErrorResponse> {
    return this.http.post<string>(this.getUrl("batch-add-contribution-employees"), batchCommand).pipe(
      catchError(this.handleError)
    );
  }

  getAssignedEmployees(id: number): Observable<EmployeeInterface[]>  {
    return this.http.get<EmployeeInterface[]>(this.getUrl(`all-contribution-employees-by-component`,id))
      .pipe(
        catchError(this.handleError)
      );
  }

  removeBatchEmployees(batchCommand: ContributionDeductionRemoveBatchInterface): Observable<any | HttpErrorResponse> {
    console.log("contributions batch command:");
    return this.http.post<ContributionDeductionRemoveBatchInterface>(this.getUrl("batch-remove-contribution-employees"), batchCommand).pipe(
      catchError(this.handleError)
    );
  }

  getContributionByComponentAndEmployee(componentTypeId: number, employeeId: number): Observable<PayrollContributionInterface> {
    return this.http.get<PayrollContributionInterface>(this.getUrl(`get-contribution-by-component-and-employee`, componentTypeId,employeeId)).pipe(
      catchError(this.handleError)
    );
  }
}
