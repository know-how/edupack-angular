import {BaseInterface} from "../../../../utilities";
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
