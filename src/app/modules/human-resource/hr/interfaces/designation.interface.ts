import {BaseInterface} from "../../../../utilities";
import {GradeInterface} from "./grade.interface";

export interface DesignationInterface  extends BaseInterface {
  title: string,
  description: string,
  grade?: GradeInterface,
}
