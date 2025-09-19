export interface ContributionDeductionEmployeeBatchInterface {
  payComponentId: number; // The ID for "Gym Membership Subsidy"
  employeeIds:number[]; // The list of selected employee IDs
  amount: number;
  companyAmount?: number;
  startDate: number;
  endDate?: number;
  isRecurring: boolean;
}
