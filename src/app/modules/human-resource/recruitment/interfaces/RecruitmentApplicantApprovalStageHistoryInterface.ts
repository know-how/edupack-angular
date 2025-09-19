import {RecruitmentApplicantApproverInterface} from "./RecruitmentApplicantApproverInterface";
import {ApplicantDetailsInterface} from "./applicant-details-interface";
import {RecruitmentApplicantApprovalStageInterface} from "./recruitment-applicant-approval-stage.interface";
import {ApprovalStageHistoryInterface} from "../../../../utilities/interfaces/ApprovalStageHistoryInterface";
import {JobVacantInterface} from "./job-vacant.interface";

export interface RecruitmentApplicantApprovalStageHistoryInterface extends ApprovalStageHistoryInterface{
  stage: RecruitmentApplicantApprovalStageInterface;
  applicant: ApplicantDetailsInterface;
  stageApprover: RecruitmentApplicantApproverInterface;
  vacant: JobVacantInterface;
}
