import {BaseInterface} from "../../../utilities";
import {HostelDetailInterface} from "./HostelDetailInterface";

export interface HostelRequestInterface extends BaseInterface{
  requestType : string,
  description : string,
  isCompleted : boolean,
  // student : AdmissionStudentInterface,
  hostel : HostelDetailInterface;
}
