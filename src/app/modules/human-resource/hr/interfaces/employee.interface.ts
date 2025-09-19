import {BaseInterface} from "../../../../utilities";
import {SectionInterface} from "./section.interface";
import {DesignationInterface} from "./designation.interface";
import {SubDepartmentInterface} from "./sub-department.interface";
import {EmploymentStatus, EmploymentType, Gender, MaritalStatus, Status, Title} from "../../../../utilities/enums/Enums";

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
  gender?: Gender;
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
  employmentStatus: EmploymentStatus
  type?: EmploymentType;
  religion?: string;
  phoneNumber?: string;
  driverLicenseNumber?: string;
}
