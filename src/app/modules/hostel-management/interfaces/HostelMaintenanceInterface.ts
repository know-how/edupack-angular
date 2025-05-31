import {HostelDetailInterface} from "./HostelDetailInterface";

export interface HostelMaintenanceInterface{
  description : string,
  status : string,
  assignedTo : string,
  hostel : HostelDetailInterface,
}
