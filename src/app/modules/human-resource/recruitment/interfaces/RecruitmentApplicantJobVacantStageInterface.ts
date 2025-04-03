import {BaseInterface} from "../../../../shared";
import {RecruitmentApplicantApprovalStageInterface} from "./recruitment-applicant-approval-stage.interface";
import {ApplicantDetailsInterface} from "./applicant-details-interface";
import {JobVacantInterface} from "./job-vacant.interface";
import {RecruitmentApplicantApprovalStageHistoryInterface} from "./RecruitmentApplicantApprovalStageHistoryInterface";

export interface RecruitmentApplicantJobVacantStageInterface extends BaseInterface{
  stage: RecruitmentApplicantApprovalStageInterface;
  applicantDetail: ApplicantDetailsInterface;
  vacant: JobVacantInterface;
  history: RecruitmentApplicantApprovalStageHistoryInterface[];
}
