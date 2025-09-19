import {EmploymentStatus, EmploymentType, Gender, MaritalStatus, Title} from "../../../../utilities/enums/Enums";
import {ApplicantEducationInterface} from "./applicant-education-interface";
import {ApplicantSkillInterface} from "./applicant-skill-interface";
import {ApplicantExperienceInterface} from "./applicant-experience-interface";
import {BaseInterface} from "../../../../utilities";
import {JobVacantInterface} from "./job-vacant.interface";
import {ApprovalStageInterface} from "../../../../utilities/interfaces/approval-stage-interface";

export interface ApplicantDetailsInterface extends BaseInterface{
  vacancies: JobVacantInterface[],
  title: Title,
  profilePicture: string,
  gender: Gender,
  maritalStatus: MaritalStatus,
  firstname: string,
  middlename: string,
  lastname: string,
  email: string,
  status: string,
  phoneNumber: string,
  nationalId: string,
  nationality: string,
  resume: string,
  dateOfBirth: string,
  address: string,
  educations?: ApplicantEducationInterface[],
  skills?: ApplicantSkillInterface[],
  experiences?: ApplicantExperienceInterface[],
  stage?: ApprovalStageInterface,
  interviews?: ApprovalStageInterface,
  employmentStatus: EmploymentStatus
}
