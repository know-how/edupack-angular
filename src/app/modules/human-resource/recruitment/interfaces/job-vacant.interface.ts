import {BaseInterface} from "../../../../utilities";
import {DesignationInterface, SubDepartmentInterface} from "../../hr/interfaces";
import {JobCategoryInterface} from "../JobCategoryInterface";
import {ApplicantDetailsInterface} from "./applicant-details-interface";
import {EmploymentType} from "../../../../utilities/enums/Enums";

export interface JobVacantInterface extends BaseInterface{
  designation:DesignationInterface,
  subDepartment:SubDepartmentInterface,
  category:JobCategoryInterface,
  description:string,
  jobType:EmploymentType,
  openingDate:Date,
  closingDate:Date,
  applicants?: ApplicantDetailsInterface[]
}
