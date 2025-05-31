import {LeaveApplicantTypeStageInterface} from "./LeaveApplicantTypeStageInterface";
import {LeaveApprovalStageHistoryInterface} from "./LeaveApprovalStageHistoryInterface";

export interface LeaveApplicationStageHistoryInterface {
  leaveApplicationStage: LeaveApplicantTypeStageInterface,
  leaveApprovalStageHistoryList: LeaveApprovalStageHistoryInterface[]
}
