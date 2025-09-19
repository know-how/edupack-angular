import {EmployeeMiniInterface} from "../interfaces";
export interface AssignedEmployeeResponse {
  /**
   * The type of pay component found.
   * 'None' is used when no employees are assigned to either.
   */
  type: 'Contribution' | 'Deduction' | 'None';

  /**
   * The list of employees found.
   * This will be an empty array if the type is 'None'.
   */
  employees: EmployeeMiniInterface[];
}
