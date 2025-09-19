import {BaseInterface} from "../../../../utilities";
import {DepartmentInterface} from "./department.interface";

export interface SubDepartmentInterface  extends BaseInterface {
  name: string,
  code: string,
  description?: string,
  department?: DepartmentInterface
}
