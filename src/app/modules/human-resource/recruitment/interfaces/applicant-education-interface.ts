import {BaseInterface} from "../../../../utilities";
import {ApplicantDetailsInterface} from "./applicant-details-interface";

export interface ApplicantEducationInterface extends BaseInterface{
  school: string,
  level: string,
  Applicant?: ApplicantDetailsInterface;
}
