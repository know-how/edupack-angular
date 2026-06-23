import { BaseInterface } from "../../../utilities";

export interface AdmissionAcademicYear extends BaseInterface {
    year: string; // LocalDate yyyy-MM-dd
    semester?: any; // Avoiding strict type for now to prevent circular dependency issues if Semester interface is separate, or I should import it.
    semesterStart: string;
    semesterEnd: string;
}

export interface AdmissionSession extends BaseInterface {
    name: string;
    academicYear: AdmissionAcademicYear;
    startDate: string;
    endDate: string;
    applicationFeeAmount: number;
    status: string;
}
