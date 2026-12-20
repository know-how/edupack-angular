import {ApprovalStageInterface} from "../../../../utilities/interfaces/approval-stage-interface";
import {DepartmentInterface} from "../../hr/interfaces";

export interface RecruitmentApplicantApprovalStageInterface extends ApprovalStageInterface{
  description?: string;
  approvers: any[]
}
