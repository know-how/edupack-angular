export interface AdmissionStudentInterface {
    id?: number;
    firstname: string;
    middlename?: string;
    lastname: string;
    gender: string; // Enum: MALE, FEMALE
    studentNumber?: string;
    nationalId: string;
    nationality: string;
    email: string;
    contact: string;
    altcontact?: string;
    physicalAddress: string;
    applicationStatus?: string; // Enum: APPLIED, REVIEW, ACCEPTED, REJECTED
    applicationDate?: string;
    programId?: number; // Linking to AdmissionProgram
    academicYearId?: number; // Linking to AcademicYear
}
