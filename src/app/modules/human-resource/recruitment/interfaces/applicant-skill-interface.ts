import {BaseInterface} from "../../../../utilities";
import {ApplicantDetailsInterface} from "./applicant-details-interface";

export interface ApplicantSkillInterface extends BaseInterface{
  skill: string,
  years: number,
  Applicant?: ApplicantDetailsInterface;
}
