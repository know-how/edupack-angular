import {BaseInterface} from "../../../../utilities";
import {DesignationInterface, GradeInterface} from "../../hr/interfaces";

export interface PayrollPayGradeInterface extends BaseInterface{
  payGradeName?: GradeInterface;
  minimumSalary: number;
  maximumSalary: number;
  designations?: DesignationInterface[];
}
