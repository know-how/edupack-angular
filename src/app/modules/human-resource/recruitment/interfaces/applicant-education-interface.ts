import {BaseInterface} from "../../../../shared";
import {ApplicantDetailsInterface} from "./applicant-details-interface";

export interface ApplicantEducationInterface extends BaseInterface{
  school: string,
  level: string,
  Applicant?: ApplicantDetailsInterface;
}
