import {BaseInterface} from "../../../../shared";
import {DesignationInterface, SubDepartmentInterface} from "../../hr/interfaces";
import {JobCategoryInterface} from "../JobCategoryInterface";

export interface JobVacantInterface extends BaseInterface{
  designation:DesignationInterface,
  subDepartment:SubDepartmentInterface,
  category:JobCategoryInterface,
  description:string,
  openingDate:Date,
  closedDate:Date,
}
