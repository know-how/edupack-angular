import {BaseInterface} from "../../../../utilities";
import {Priority} from "../../../../utilities/enums/Enums";
import {ApplicantDetailsInterface} from "./applicant-details-interface";
import {EmployeeInterface} from "../../hr/interfaces";
import {JobVacantInterface} from "./job-vacant.interface";

export interface ApplicantInterviewInterface extends BaseInterface{
  employee?: EmployeeInterface;
  personalityScore: number;
  appearanceScore: number;
  confidenceScore: number;
  knowledgeScore: number;
  notes: string;
  priority: Priority;
  applicant?: ApplicantDetailsInterface;
  vacant?: JobVacantInterface;
}
