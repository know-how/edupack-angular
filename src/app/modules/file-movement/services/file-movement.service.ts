import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PaginationInterface } from '../../../utilities/interfaces/PaginationInterface';

export interface FileDetail {
  id?: number;
  fileName: string;
  fileType?: string;
  serialNo: string;
  description?: string;
  status?: string;
  issuedTo?: number | null;
  createdDate?: string;
  lastModifiedDate?: string;
}

export interface FileContent {
  id?: number;
  fileDetail?: FileDetail;
  content: string;
  pages: number;
}

export interface FileRequest {
  id?: number;
  userId: number;
  fileDetail?: FileDetail;
  fileName: string;
  fileType?: string;
  serialNo?: string;
  description?: string;
  status?: string;
}

export interface FileTransfer {
  id?: number;
  fileDetail: FileDetail;
  fromUser: number;
  toUser: number;
  transferDate: string;
  notes?: string;
  status?: string;
}

export interface FileHistory {
  id?: number;
  fileDetail?: FileDetail;
  fileRequest?: FileRequest;
  borrowedBy?: number;
  dateBorrowed?: string;
  issuedBy?: string;
  type?: string;
}

export interface CreateFileCommand {
  fileName: string;
  fileType?: string;
  serialNo: string;
  description?: string;
}

export interface AddFileContentCommand {
  content: string;
  pages: number;
}

export interface CreateFileRequestCommand {
  userId: number;
  fileName: string;
  fileType?: string;
  serialNo?: string;
  description?: string;
}

export interface CreateFileTransferCommand {
  fileDetailId: number;
  fromUser: number;
  toUser: number;
  transferDate: string;
  notes?: string;
}

export interface FileMovementDashboardStats {
  availableFiles: number;
  issuedFiles: number;
  pendingRequests: number;
  pendingTransfers: number;
}

export const FILE_STATUSES = ['AVAILABLE', 'ISSUED'] as const;
export const FILE_REQUEST_STATUSES = ['PENDING', 'GRANTED', 'RETURNED'] as const;
export const FILE_TRANSFER_STATUSES = ['PENDING', 'ACCEPTED', 'DECLINED'] as const;

@Injectable({
  providedIn: 'root'
})
export class FileMovementService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/v1/file-movement`;

  getFiles(page: number, size: number, search: string, sort: string[]): Observable<PaginationInterface<FileDetail>> {
    let params = this.pagingParams(page, size, sort);
    if (search) {
      params = params.set('searchQuery', search);
    }
    return this.http.get<PaginationInterface<FileDetail>>(`${this.baseUrl}/files`, { params });
  }

  getFile(id: number): Observable<FileDetail> {
    return this.http.get<FileDetail>(`${this.baseUrl}/files/${id}`);
  }

  createFile(body: CreateFileCommand): Observable<FileDetail> {
    return this.http.post<FileDetail>(`${this.baseUrl}/files`, body);
  }

  updateFile(id: number, body: CreateFileCommand): Observable<FileDetail> {
    return this.http.put<FileDetail>(`${this.baseUrl}/files/${id}`, body);
  }

  addContent(fileId: number, body: AddFileContentCommand): Observable<FileContent> {
    return this.http.post<FileContent>(`${this.baseUrl}/files/${fileId}/contents`, body);
  }

  getRequests(page: number, size: number, status: string, sort: string[]): Observable<PaginationInterface<FileRequest>> {
    let params = this.pagingParams(page, size, sort);
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<PaginationInterface<FileRequest>>(`${this.baseUrl}/requests`, { params });
  }

  createRequest(body: CreateFileRequestCommand): Observable<FileRequest> {
    return this.http.post<FileRequest>(`${this.baseUrl}/requests`, body);
  }

  issueRequest(id: number, issuedBy: string): Observable<FileRequest> {
    const params = new HttpParams().set('issuedBy', issuedBy);
    return this.http.post<FileRequest>(`${this.baseUrl}/requests/${id}/issue`, null, { params });
  }

  returnRequest(id: number): Observable<FileRequest> {
    return this.http.post<FileRequest>(`${this.baseUrl}/requests/${id}/return`, {});
  }

  getTransfers(page: number, size: number, status: string, sort: string[]): Observable<PaginationInterface<FileTransfer>> {
    let params = this.pagingParams(page, size, sort);
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<PaginationInterface<FileTransfer>>(`${this.baseUrl}/transfers`, { params });
  }

  createTransfer(body: CreateFileTransferCommand): Observable<FileTransfer> {
    return this.http.post<FileTransfer>(`${this.baseUrl}/transfers`, body);
  }

  acceptTransfer(id: number, acceptedBy: string): Observable<FileTransfer> {
    const params = new HttpParams().set('acceptedBy', acceptedBy);
    return this.http.post<FileTransfer>(`${this.baseUrl}/transfers/${id}/accept`, null, { params });
  }

  declineTransfer(id: number, declinedBy: string): Observable<FileTransfer> {
    const params = new HttpParams().set('declinedBy', declinedBy);
    return this.http.post<FileTransfer>(`${this.baseUrl}/transfers/${id}/decline`, null, { params });
  }

  getHistory(fileId: number): Observable<FileHistory[]> {
    return this.http.get<FileHistory[]>(`${this.baseUrl}/files/${fileId}/history`);
  }

  getDashboard(): Observable<FileMovementDashboardStats> {
    return this.http.get<FileMovementDashboardStats>(`${this.baseUrl}/dashboard`);
  }

  private pagingParams(page: number, size: number, sort: string[]): HttpParams {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    if (sort && sort.length) {
      params = params.set('sort', sort.join(','));
    }
    return params;
  }
}
