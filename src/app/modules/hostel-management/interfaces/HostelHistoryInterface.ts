import {BaseInterface} from "../../../shared";
import {HostelRoomInterface} from "./HostelRoomInterface";

export interface HostelHistoryInterface extends BaseInterface{
  checkInDate : string,
  checkOutDate : string,
  room : HostelRoomInterface,
  // student : AdmissionStudentInterface
}
