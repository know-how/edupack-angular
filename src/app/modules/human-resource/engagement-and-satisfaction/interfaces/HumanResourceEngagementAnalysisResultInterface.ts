import {BaseInterface} from "../../../../utilities";

export interface HumanResourceEngagementAnalysisResultInterface extends BaseInterface {
  overallSentiment: string;
  sentimentScore: number;
  summary: string;
  recommendations: string;
}
