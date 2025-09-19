import {BaseInterface} from "../../../../utilities";
import {
  LeaveApprovalStageInterface,
  LeaveTypeInterface,
  LeaveApprovalStageHistoryInterface
} from "../../leave/interfaces";
import {} from "./LeaveApprovalStageInterface";
import {EmployeeInterface} from "../../hr/interfaces";

export interface LeaveApplicantTypeStageInterface extends BaseInterface{
  stage: LeaveApprovalStageInterface;
  applicantDetail: EmployeeInterface;
  leave: LeaveTypeInterface;
  history: LeaveApprovalStageHistoryInterface[];
}
