export interface EBMModuleMarkSubmissionInterface {
    id?: number;
    curriculumCourseId: number;
    studentId: number;
    examinerId: number;
    rawMark: number;
    moderatedMark?: number;
    markType: string; // COURSEWORK, EXAM, FINAL_COMBINED
    submissionDate: Date;
    status: string; // PENDING_MODERATION, MODERATED, AWAITING_BOARD, APPROVED
    active?: boolean;
    deleted?: boolean;
}

export interface EBMInternalModerationReportInterface {
    id?: number;
    curriculumCourseId: number;
    moderatorId: number;
    comments: string;
    adjustmentsRecommended: boolean;
    adjustmentDetails?: string;
    reportDate: Date;
    status: string;
    active?: boolean;
    deleted?: boolean;
}

export interface EBMExaminationBoardMeetingInterface {
    id?: number;
    title: string;
    meetingDateTime: Date;
    location: string;
    agenda: string;
    chairpersonId: number;
    status: string;
    minutes: string;
    active?: boolean;
    deleted?: boolean;
}

export interface EBMBoardDecisionInterface {
    id?: number;
    meetingId: number;
    studentId?: number;
    courseId?: number;
    decisionType: string;
    decisionDetails: string;
    effectiveDate: Date;
    active?: boolean;
    deleted?: boolean;
}

export interface EBMAcademicMisconductCaseInterface {
    id?: number;
    studentId: number;
    examId?: number;
    courseId?: number;
    incidentDate: Date;
    description: string;
    severity: string;
    status: string;
    outcome?: string;
    active?: boolean;
    deleted?: boolean;
}

export interface EBMAppealInterface {
    id?: number;
    studentId: number;
    resultId?: number;
    appealDate: Date;
    grounds: string;
    status: string;
    outcome?: string;
    active?: boolean;
    deleted?: boolean;
}

export interface EBMExceptionalCircumstanceInterface {
    id?: number;
    studentId: number;
    submissionDate: Date;
    circumstanceType: string;
    description: string;
    evidenceProvided: boolean;
    status: string;
    outcome?: string;
    active?: boolean;
    deleted?: boolean;
}

export interface EBMStudentResultInterface {
    id?: number;
    studentId: number;
    courseId: number;
    finalMark: number;
    grade: string;
    status: string; // DRAFT, MODERATED, RATIFIED, PUBLISHED
    academicYear: string;
    active?: boolean;
    deleted?: boolean;
}
