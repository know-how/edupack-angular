import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollDeductionInterface} from "../../payroll/interfaces";
import {map, Observable, throwError} from "rxjs";
import {ProgramInterface} from "../../../admission/interfaces";
import {HttpErrorResponse} from "@angular/common/http";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {
  ContributionDeductionEmployeeBatchInterface
} from "../../payroll/interfaces/ContributionDeductionEmployeeBatchInterface";
import {EmployeeInterface} from "../../hr/interfaces";
import {
  ContributionDeductionRemoveBatchInterface
} from "../../payroll/interfaces/ContributionDeductionRemoveBatchInterface";

@Injectable({
  providedIn: 'root'
})
export class PayrollDeductionService extends BaseCrudService<PayrollDeductionInterface, {  }, {}>{

  protected override endpoint = '/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payroll-deductions-pageable',
    create: 'create-deduction',
    update: 'update-deduction',
    findById: 'get-deduction-by-id',
    findAll: 'all-deductions',
    delete: 'delete-vacant',
    softDelete: 'soft-delete-deduction',
  };
  constructor() {
    super();
  }

  assignBatchEmployees(batchCommand: ContributionDeductionEmployeeBatchInterface): Observable<any | HttpErrorResponse>  {
    return this.http.post<void>(this.getUrl(`batch-add-deduction-employees`), batchCommand)
      .pipe(
        map(() => void 0),
        catchError(this.handleError)
      );
  }

  getAssignedEmployees(id: number): Observable<EmployeeInterface[]>  {
    console.log("getting employees for deduction component with id: " + id);
    return this.http.get<EmployeeInterface[]>(this.getUrl(`all-deductions-employees-by-component`,id))
      .pipe(
        catchError(this.handleError)
      );
  }

  removeBatchEmployees(batchCommand: ContributionDeductionRemoveBatchInterface): Observable<any | HttpErrorResponse> {
    console.log("deductions batch command:");
    return this.http.post<void>(this.getUrl("batch-remove-deduction-employees"), batchCommand).pipe(
      map(() => void 0),
      catchError(this.handleError)
    );
  }

  getDeductionByComponentAndEmployee(componentTypeId: number, employeeId: number): Observable<PayrollDeductionInterface> {
    console.log(this.getUrl(`get-deduction-by-component-and-employee`, componentTypeId,employeeId))
    return this.http.get<PayrollDeductionInterface>(this.getUrl(`get-deduction-by-component-and-employee`, componentTypeId,employeeId)).pipe(
      catchError(this.handleError)
    );
  }
}
