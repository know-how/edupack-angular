
import {
  ApplicantEducationInterface
} from "../../../../modules/human-resource/recruitment/interfaces/applicant-education-interface";
import {
  ApplicantExperienceInterface
} from "../../../../modules/human-resource/recruitment/interfaces/applicant-experience-interface";
import {
  ApplicantSkillInterface
} from "../../../../modules/human-resource/recruitment/interfaces/applicant-skill-interface";
import {JobVacantInterface} from "../../../../modules/human-resource/recruitment/interfaces";
import {Gender, MaritalStatus, Title} from "../../../../utilities/enums/Enums";

export interface Vacancy {
  vacant:JobVacantInterface
  firstname: string;
  middlename?: string;
  title: Title;
  lastname: string;
  phoneNumber: string;
  resume: string;
  enabled?: boolean;
  email: string;
  nationalId: string;
  dateOfBirth?: Date;
  gender?: Gender;
  address?: string;
  joiningDate?: Date;
  nationality?: string;
  maritalStatus?: MaritalStatus;
  educationList?: ApplicantEducationInterface[];
  experiences?: ApplicantExperienceInterface[];
  skills?: ApplicantSkillInterface[];
}
