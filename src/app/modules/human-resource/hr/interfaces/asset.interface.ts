import { BaseInterface } from "../../../../utilities";
import { EmployeeInterface } from "./employee.interface";

export interface EmployeeAssetInterface extends BaseInterface {
  name: string;
  code: string;
  serialNumber?: string;
  category?: string;
  status: string;
  assignedDate?: string | null;
  notes?: string;
  employee?: EmployeeInterface | null;
}
