import { BaseInterface } from '../../../utilities';

export interface Hostel extends BaseInterface {
  name: string;
  address: string;
  totalRooms: number;
  wardenName?: string;
}

export interface HostelCategory extends BaseInterface {
  category: string;
  description: string;
}

export interface HostelRoom extends BaseInterface {
  roomNumber: string;
  capacity: number;
  availability: boolean;
  price: number;
  condition: string;
  hostel: Hostel;
  category: HostelCategory;
}

export interface HostelStudent {
  id: number;
  firstname: string;
  lastname: string;
  studentNumber?: string;
  email?: string;
  contact?: string;
}

export type HostelRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'ALLOCATED' | 'CANCELLED';

export interface HostelRequest extends BaseInterface {
  requestType: string;
  description: string;
  is_completed?: boolean;
  isCompleted?: boolean;
  status: HostelRequestStatus;
  student?: HostelStudent;
  hostel?: Hostel;
  preferredCategory?: HostelCategory;
  allocatedRoom?: HostelRoom;
  adminNotes?: string;
  preferredCheckInDate?: string;
  preferredCheckOutDate?: string;
}

export interface HostelHistory extends BaseInterface {
  checkInDate: string;
  checkOutDate: string;
  room?: HostelRoom;
  student?: HostelStudent;
}

export interface HostelAnalytics {
  totalHostels: number;
  totalRooms: number;
  availableRooms: number;
  occupiedRooms: number;
  totalRequests: number;
  pendingRequests: number;
  totalAllocations: number;
}

export interface StudentHostelPortalData {
  student: HostelStudent;
  requests: HostelRequest[];
  history: HostelHistory[];
  hostels: Hostel[];
  categories: HostelCategory[];
}
