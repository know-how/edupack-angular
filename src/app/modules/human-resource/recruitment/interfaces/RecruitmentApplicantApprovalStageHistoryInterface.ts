import {RecruitmentApplicantApprover} from "./recruitment-applicant-approver";
import {ApplicantDetailsInterface} from "./applicant-details-interface";
import {RecruitmentApplicantApprovalStageInterface} from "./recruitment-applicant-approval-stage.interface";
import {ApprovalStageHistoryInterface} from "../../../../shared/interfaces/ApprovalStageHistoryInterface";
import {JobVacantInterface} from "./job-vacant.interface";

export interface RecruitmentApplicantApprovalStageHistoryInterface extends ApprovalStageHistoryInterface{
  stage: RecruitmentApplicantApprovalStageInterface;
  applicant: ApplicantDetailsInterface;
  stageApprover: RecruitmentApplicantApprover;
  vacant: JobVacantInterface;
}
