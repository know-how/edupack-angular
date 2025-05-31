import {BaseInterface} from "../../../shared";
import {HostelRoomCategoryInterface} from "./HostelRoomCategoryInterface";
import {RoomCondition} from "../../../shared/enums/Enums";
import {HostelDetailInterface} from "./HostelDetailInterface";

export interface HostelRoomInterface extends BaseInterface{
  roomNumber : string,
  capacity : number,
  availability : boolean,
  price : number,
  hostel: HostelDetailInterface,
  condition : RoomCondition,
  category : HostelRoomCategoryInterface
}
