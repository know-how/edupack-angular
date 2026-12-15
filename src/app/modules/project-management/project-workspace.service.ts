import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ProjectWorkspace {
  id?: number;
  projectCode: string;
  name: string;
  description?: string;
  status?: string;
  priority?: string;
  startDate?: string | null;
  endDate?: string | null;
  managerEmployeeId?: number | null;
  departmentId?: number | null;
  budgetAmount?: number | null;
  spentAmount?: number | null;
  progress?: number | null;
  health?: string;
  active?: boolean;
}

export interface ProjectTask {
  id?: number;
  projectId: number;
  title: string;
  description?: string;
  assigneeEmployeeId?: number | null;
  status?: string;
  priority?: string;
  startDate?: string | null;
  dueDate?: string | null;
  progress?: number | null;
  active?: boolean;
}

export interface ProjectMilestone {
  id?: number;
  projectId: number;
  title: string;
  dueDate?: string | null;
  status?: string;
  progress?: number | null;
  ownerEmployeeId?: number | null;
  active?: boolean;
}

export interface ProjectRisk {
  id?: number;
  projectId: number;
  title: string;
  category?: string;
  likelihood?: string;
  impact?: string;
  riskScore?: number | null;
  status?: string;
  ownerEmployeeId?: number | null;
  mitigationPlan?: string;
  active?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProjectWorkspaceService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/projects`;

  dashboard(): Observable<any> {
    return this.http.get<any>(`${this.base}/dashboard`);
  }

  projects(): Observable<ProjectWorkspace[]> {
    return this.http.get<ProjectWorkspace[]>(this.base);
  }

  createProject(body: ProjectWorkspace): Observable<ProjectWorkspace> {
    return this.http.post<ProjectWorkspace>(this.base, body);
  }

  updateProject(id: number, body: ProjectWorkspace): Observable<ProjectWorkspace> {
    return this.http.put<ProjectWorkspace>(`${this.base}/${id}`, body);
  }

  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  tasks(): Observable<ProjectTask[]> {
    return this.http.get<ProjectTask[]>(`${this.base}/tasks`);
  }

  createTask(body: ProjectTask): Observable<ProjectTask> {
    return this.http.post<ProjectTask>(`${this.base}/tasks`, body);
  }

  updateTask(id: number, body: ProjectTask): Observable<ProjectTask> {
    return this.http.put<ProjectTask>(`${this.base}/tasks/${id}`, body);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/tasks/${id}`);
  }

  milestones(): Observable<ProjectMilestone[]> {
    return this.http.get<ProjectMilestone[]>(`${this.base}/milestones`);
  }

  createMilestone(body: ProjectMilestone): Observable<ProjectMilestone> {
    return this.http.post<ProjectMilestone>(`${this.base}/milestones`, body);
  }

  updateMilestone(id: number, body: ProjectMilestone): Observable<ProjectMilestone> {
    return this.http.put<ProjectMilestone>(`${this.base}/milestones/${id}`, body);
  }

  deleteMilestone(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/milestones/${id}`);
  }

  risks(): Observable<ProjectRisk[]> {
    return this.http.get<ProjectRisk[]>(`${this.base}/risks`);
  }

  createRisk(body: ProjectRisk): Observable<ProjectRisk> {
    return this.http.post<ProjectRisk>(`${this.base}/risks`, body);
  }

  updateRisk(id: number, body: ProjectRisk): Observable<ProjectRisk> {
    return this.http.put<ProjectRisk>(`${this.base}/risks/${id}`, body);
  }

  deleteRisk(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/risks/${id}`);
  }
}
