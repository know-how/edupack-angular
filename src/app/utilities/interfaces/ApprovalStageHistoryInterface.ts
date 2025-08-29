import {BaseInterface} from "./BaseInterface";
import {ApprovalStatus} from "../enums/Enums";

export interface ApprovalStageHistoryInterface extends BaseInterface{
  outcome : ApprovalStatus;
  comment: string;
}
