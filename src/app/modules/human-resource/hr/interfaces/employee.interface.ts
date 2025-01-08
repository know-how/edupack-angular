import {BaseInterface} from "../../../../shared";
import {GenderEnum} from "../../../../shared/interfaces/GenderEnum";
import {SectionInterface} from "./section.interface";
import {DesignationInterface} from "./designation.interface";
import {SubDepartmentInterface} from "./sub-department.interface";

export enum Title {
  MR = "MR",
  MRS = "MRS",
  MS = "MS",
  DR = "DR",
  PROF = "PROF"
}

export enum MaritalStatus {
  SINGLE = "SINGLE",
  MARRIED = "MARRIED",
  DIVORCED = "DIVORCED",
  SEPARATED = "SEPARATED",
  WIDOWED = "WIDOWED"
}

export enum Status {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  TERMINATED = "TERMINATED"
}

export enum EmploymentType {
  PERMANENT = "PERMANENT",
  CONTRACT = "CONTRACT",
  TEMPORARY = "TEMPORARY",
  INTERN = "INTERN"
}

export interface EmployeeInterface extends BaseInterface {
  firstname: string;
  middlename?: string;
  title: Title;
  lastname: string;
  enabled?: boolean;
  email: string;
  nationalId: string;
  ecnumber: string;
  dateOfBirth?: Date;
  gender?: GenderEnum;
  address?: string;
  joiningDate?: Date;
  nationality?: string;
  maritalStatus?: MaritalStatus;
  // earnings?: HumanResourcePayrollEarning[];
  // deductions?: HumanResourcePayrollDeduction[];
  // baseSalary?: HumanResourceEmployeeBaseSalary;
  // applicant?: RecruitmentApplicantDetail;
  subDepartment?: SubDepartmentInterface;
  department?: DesignationInterface;
  position?: DesignationInterface;
  section?: SectionInterface;
  status?: Status;
  type?: EmploymentType;
  religion?: string;
  phoneNumber?: string;
  driverLicenseNumber?: string;
}
