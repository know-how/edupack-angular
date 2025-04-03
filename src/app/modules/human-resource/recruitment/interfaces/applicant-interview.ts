import {BaseInterface} from "../../../../shared";
import {Priority} from "../../../../shared/enums/Enums";
import {ApplicantDetailsInterface} from "./applicant-details-interface";

export interface ApplicantInterview extends BaseInterface{
  personality_score: number;
  appearance_score: number;
  confidence_score: number;
  notes: string;
  priority: Priority;
  Applicant?: ApplicantDetailsInterface;
}
