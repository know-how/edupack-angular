export interface ExamManagementExamInterface {
    id?: number;
    title: string;
    description?: string;
    startTime: Date;
    endTime: Date;
    durationMinutes: number;
    totalMarks: number;
    courseId: number;
    status: string; // SCHEDULED, ONGOING, COMPLETED, CANCELLED
    examType: string; // FINAL, INCLASS, MOCK
    venue?: string;
    documentUrl?: string;
    active?: boolean;
    deleted?: boolean;
}

export interface ExamManagementQuestionInterface {
    id?: number;
    questionText: string;
    questionType: string; // MULTIPLE_CHOICE, TRUE_FALSE, SHORT_ANSWER
    marks: number;
    examId: number;
    active?: boolean;
    deleted?: boolean;
}

export interface ExamManagementOptionInterface {
    id?: number;
    optionText: string;
    isCorrect: boolean;
    questionId: number;
    active?: boolean;
    deleted?: boolean;
}

export interface ExamManagementExamAttemptInterface {
    id?: number;
    studentId: number;
    examId: number;
    startTime: Date;
    endTime?: Date;
    score?: number;
    attemptNumber: number;
    status: string; // STARTED, SUBMITTED, GRADED
    active?: boolean;
    deleted?: boolean;
}

export interface ExamResultInterface {
    id?: number;
    studentId: number;
    examId: number;
    courseId?: number;
    score: number;
    grade: string;
    status: string; // Draft, Moderated, Ratified, Published
    remarks?: string;
    active?: boolean;
    deleted?: boolean;
}

export interface ExamInvigilationInterface {
    id?: number;
    examId: number;
    invigilatorId: number;
    role: string; // Chief Invigilator, Assistant
    isConfirmed: boolean;
    active?: boolean;
    deleted?: boolean;
}
