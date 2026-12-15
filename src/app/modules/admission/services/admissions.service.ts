import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AdmissionStage } from '../interfaces/admission-stage.interface';
import { AdmissionProgram } from '../interfaces/admission-program.interface';
import { AdmissionSession, AdmissionAcademicYear } from '../interfaces/admission-session.interface';
import { ProgramQuota } from '../interfaces/admission-quota.interface';

export interface DashboardMetricsDTO {
    totalApplicants: number;
    underReview: number;
    interviewsScheduled: number;
    offersSent: number;
}

export interface FunnelStageDTO {
    stage: string;
    count: number;
    percent: number;
}

export interface ActivityLogDTO {
    applicantName: string;
    action: string;
    timeAgo: string;
}

export interface TrendPointDTO {
    label: string;
    count: number;
}

export interface PipelineCardDTO {
    id: number;
    applicantName: string;
    status: string;
    score: number;
    programName: string;
}

@Injectable({
    providedIn: 'root'
})
export class AdmissionsService {

    private apiUrl = `${environment.apiUrl}/api/v1/admissions`;

    constructor(private http: HttpClient) { }

    getDashboardMetrics(): Observable<DashboardMetricsDTO> {
        return this.http.get<DashboardMetricsDTO>(`${this.apiUrl}/dashboard/metrics`);
    }

    getFunnelData(): Observable<FunnelStageDTO[]> {
        return this.http.get<FunnelStageDTO[]>(`${this.apiUrl}/dashboard/funnel`);
    }

    getRecentActivity(): Observable<ActivityLogDTO[]> {
        return this.http.get<ActivityLogDTO[]>(`${this.apiUrl}/dashboard/activity`);
    }

    getTrendData(): Observable<TrendPointDTO[]> {
        return this.http.get<TrendPointDTO[]>(`${this.apiUrl}/dashboard/trend`);
    }

    getPipelineData(): Observable<PipelineCardDTO[]> {
        return this.http.get<PipelineCardDTO[]>(`${this.apiUrl}/pipeline`);
    }

    updateApplicationStatus(id: number, status: string): Observable<void> {
        return this.http.patch<void>(`${this.apiUrl}/application/${id}/status`, { status });
    }

    // Setup: Stages
    getStages(): Observable<AdmissionStage[]> {
        return this.http.get<AdmissionStage[]>(`${this.apiUrl}/public/stages`);
    }

    createStage(stage: any): Observable<AdmissionStage> {
        return this.http.post<AdmissionStage>(`${this.apiUrl}/setup/stages`, stage);
    }

    updateStage(id: number, stage: any): Observable<AdmissionStage> {
        return this.http.put<AdmissionStage>(`${this.apiUrl}/setup/stages/${id}`, stage);
    }

    deleteStage(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/setup/stages/${id}`);
    }

    reorderStages(orderedIds: number[]): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/setup/stages/reorder`, orderedIds);
    }

    // Setup: Programs
    getPrograms(): Observable<AdmissionProgram[]> {
        return this.http.get<AdmissionProgram[]>(`${this.apiUrl}/setup/programs/all`);
    }

    createProgram(program: any): Observable<AdmissionProgram> {
        return this.http.post<AdmissionProgram>(`${this.apiUrl}/setup/programs`, program);
    }

    updateProgram(id: number, program: any): Observable<AdmissionProgram> {
        return this.http.put<AdmissionProgram>(`${this.apiUrl}/setup/programs/${id}`, program);
    }

    activateProgram(id: number, status: boolean): Observable<AdmissionProgram> {
        return this.http.put<AdmissionProgram>(`${this.apiUrl}/setup/programs/${id}/activate`, {}, { params: { status: status.toString() } });
    }

    getProgramsSearch(page: number, size: number, query: string): Observable<any> {
        let url = `${this.apiUrl}/setup/programs?page=${page}&size=${size}`;
        if (query) {
            url += `&query=${query}`;
        }
        return this.http.get<any>(url);
    }

    deleteProgram(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/setup/programs/${id}`);
    }

    // Setup: Academic Years
    getAcademicYears(): Observable<AdmissionAcademicYear[]> {
        return this.http.get<AdmissionAcademicYear[]>(`${this.apiUrl}/setup/academic-years/all`);
    }

    createAcademicYear(year: any): Observable<AdmissionAcademicYear> {
        return this.http.post<AdmissionAcademicYear>(`${this.apiUrl}/setup/academic-years`, year);
    }

    updateAcademicYear(id: number, year: any): Observable<AdmissionAcademicYear> {
        return this.http.put<AdmissionAcademicYear>(`${this.apiUrl}/setup/academic-years/${id}`, year);
    }

    deleteAcademicYear(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/setup/academic-years/${id}`);
    }

    getAcademicYearsSearch(page: number, size: number, query: string): Observable<any> {
        let url = `${this.apiUrl}/setup/academic-years?page=${page}&size=${size}`;
        if (query) {
            url += `&query=${query}`;
        }
        return this.http.get<any>(url);
    }

    // Setup: Semesters
    getSemesters(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/setup/semesters/all`);
    }

    createSemester(semester: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/setup/semesters`, semester);
    }

    updateSemester(id: number, semester: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/setup/semesters/${id}`, semester);
    }

    deleteSemester(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/setup/semesters/${id}`);
    }

    getSemestersSearch(page: number, size: number, query: string): Observable<any> {
        let url = `${this.apiUrl}/setup/semesters?page=${page}&size=${size}`;
        if (query) {
            url += `&query=${query}`;
        }
        return this.http.get<any>(url);
    }

    // Setup: Sessions
    getSessions(): Observable<AdmissionSession[]> {
        return this.http.get<AdmissionSession[]>(`${this.apiUrl}/setup/sessions/all`);
    }

    createSession(session: any): Observable<AdmissionSession> {
        return this.http.post<AdmissionSession>(`${this.apiUrl}/setup/sessions`, session);
    }

    updateSession(id: number, session: any): Observable<AdmissionSession> {
        return this.http.put<AdmissionSession>(`${this.apiUrl}/setup/sessions/${id}`, session);
    }

    activateSession(id: number, status: boolean): Observable<AdmissionSession> {
        return this.http.put<AdmissionSession>(`${this.apiUrl}/setup/sessions/${id}/activate`, {}, { params: { status: status.toString() } });
    }

    deleteSession(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/setup/sessions/${id}`);
    }

    getSessionsSearch(page: number, size: number, query: string): Observable<any> {
        let url = `${this.apiUrl}/setup/sessions?page=${page}&size=${size}`;
        if (query) {
            url += `&query=${query}`;
        }
        return this.http.get<any>(url);
    }

    // Setup: Quotas
    getAllQuotas(): Observable<ProgramQuota[]> {
        return this.http.get<ProgramQuota[]>(`${this.apiUrl}/setup/quotas/all`);
    }

    getQuotasByProgram(programId: number): Observable<ProgramQuota[]> {
        return this.http.get<ProgramQuota[]>(`${this.apiUrl}/setup/quotas/by-program/${programId}`);
    }

    createQuota(quota: any): Observable<ProgramQuota> {
        return this.http.post<ProgramQuota>(`${this.apiUrl}/setup/quotas`, quota);
    }

    updateQuota(id: number, quota: any): Observable<ProgramQuota> {
        return this.http.put<ProgramQuota>(`${this.apiUrl}/setup/quotas/${id}`, quota);
    }

    deleteQuota(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/setup/quotas/${id}`);
    }

    getQuotasSearch(page: number, size: number, query: string): Observable<any> {
        let url = `${this.apiUrl}/setup/quotas?page=${page}&size=${size}`;
        if (query) {
            url += `&query=${query}`;
        }
        return this.http.get<any>(url);
    }

    // Setup: Selection Criteria
    getSelectionCriteria(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/setup/selection-criteria/all`);
    }

    createSelectionCriteria(criteria: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/setup/selection-criteria`, criteria);
    }

    updateSelectionCriteria(id: number, criteria: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/setup/selection-criteria/${id}`, criteria);
    }

    deleteSelectionCriteria(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/setup/selection-criteria/${id}`);
    }

    getSelectionCriteriaSearch(page: number, size: number, query: string): Observable<any> {
        let url = `${this.apiUrl}/setup/selection-criteria?page=${page}&size=${size}`;
        if (query) {
            url += `&query=${query}`;
        }
        return this.http.get<any>(url);
    }
    // Operations: Applicant List
    getApplicants(page: number, size: number, query: string = ''): Observable<any> {
        let url = `${this.apiUrl}/applications?page=${page}&size=${size}`;
        if (query) {
            url += `&query=${query}`;
        }
        return this.http.get<any>(url);
    }

    getApplicantById(id: number): Observable<ApplicantDTO> {
        return this.http.get<ApplicantDTO>(`${this.apiUrl}/applications/${id}`);
    }

    // Operations: Document Verification
    getPendingDocuments(): Observable<DocumentDTO[]> {
        return this.http.get<DocumentDTO[]>(`${this.apiUrl}/applications/documents/pending`);
    }

    verifyDocument(id: number, status: string): Observable<void> {
        return this.http.patch<void>(`${this.apiUrl}/applications/documents/${id}/verify`, { status });
    }

    // Operations: Interview Management
    getInterviews(): Observable<InterviewDTO[]> {
        return this.http.get<InterviewDTO[]>(`${this.apiUrl}/interviews`);
    }

    scheduleInterview(interview: any): Observable<InterviewDTO> {
        return this.http.post<InterviewDTO>(`${this.apiUrl}/interviews`, interview);
    }

    saveInterviewScore(id: number, score: number, comments: string): Observable<void> {
        return this.http.patch<void>(`${this.apiUrl}/interviews/${id}/score`, { score, comments });
    }

    // Operations: Selection Committee
    getSelectionCandidates(): Observable<SelectionCandidateDTO[]> {
        // Candidates who completed interviews and are ready for decision
        return this.http.get<SelectionCandidateDTO[]>(`${this.apiUrl}/selection/candidates`);
    }

    approveCandidates(ids: number[]): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/selection/approve`, ids);
    }

    rejectCandidates(ids: number[]): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/selection/reject`, ids);
    }

    // Operations: Offer Management
    getOffers(): Observable<OfferDTO[]> {
        return this.http.get<OfferDTO[]>(`${this.apiUrl}/offers`);
    }

    updateOfferStatus(id: number, status: string): Observable<void> {
        return this.http.patch<void>(`${this.apiUrl}/offers/${id}/status`, { status });
    }

    // --- Student / Application Detail Extensions ---

    getStudentQualifications(studentId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/students/${studentId}/qualifications`);
    }

    getApplicationDocuments(applicationId: number): Observable<DocumentDTO[]> {
        return this.http.get<DocumentDTO[]>(`${this.apiUrl}/application/${applicationId}/documents`);
    }
}

export interface ApplicantDTO {
    id: number;
    code: string;
    firstName: string;
    lastName: string;
    programName: string;
    stage: string;
    status: string;
    applicationDate: string;
    email: string;
    contact: string;
    nationalId: string;
    gender: string;
}

export interface DocumentDTO {
    id: number;
    applicantName: string;
    documentType: string;
    status: string;
    link: string;
    uploadedDate: string;
}

export interface InterviewDTO {
    id: number;
    applicantName: string;
    programName: string;
    date: string;
    interviewer: string;
    score: number;
    status: string; // Scheduled, Completed, Cancelled
}

export interface SelectionCandidateDTO {
    id: number;
    applicantName: string;
    programName: string;
    aggregateScore: number;
    interviewScore: number;
    status: string;
}

export interface OfferDTO {
    id: number;
    applicantName: string;
    programName: string;
    dateIssued: string;
    expiryDate: string;
    status: string; // Generated, Accepted, Declined, Expired
}
