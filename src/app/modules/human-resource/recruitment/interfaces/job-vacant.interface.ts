import {BaseInterface} from "../../../../shared";
import {DesignationInterface, SubDepartmentInterface} from "../../hr/interfaces";
import {JobCategoryInterface} from "../JobCategoryInterface";
import {ApplicantDetailsInterface} from "./applicant-details-interface";

export interface JobVacantInterface extends BaseInterface{
  designation:DesignationInterface,
  subDepartment:SubDepartmentInterface,
  category:JobCategoryInterface,
  description:string,
  openingDate:Date,
  closingDate:Date,
  applicants?: ApplicantDetailsInterface[]
}
