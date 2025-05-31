import {ApprovalStageHistoryInterface} from "../../../../shared/interfaces/ApprovalStageHistoryInterface";
import {
  LeaveApprovalStageInterface, LeaveStageApproverInterface, LeaveTypeInterface
} from "../../leave/interfaces";
import {ApplicantDetailsInterface} from "../../recruitment/interfaces/applicant-details-interface";
import {EmployeeInterface} from "../../hr/interfaces";

export interface LeaveApprovalStageHistoryInterface extends ApprovalStageHistoryInterface{
  stage: LeaveApprovalStageInterface;
  applicant: EmployeeInterface;
  stageApprover: LeaveStageApproverInterface;
  leave: LeaveTypeInterface;
}
