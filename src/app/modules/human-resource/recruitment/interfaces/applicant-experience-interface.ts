import {BaseInterface} from "../../../../shared";
import {ApplicantDetailsInterface} from "./applicant-details-interface";

export interface ApplicantExperienceInterface extends BaseInterface {
  company: string,
  title: string,
  duties: string,
  startDate: Date,
  endDate: Date,
  current: boolean,
  applicant?: ApplicantDetailsInterface;
}
