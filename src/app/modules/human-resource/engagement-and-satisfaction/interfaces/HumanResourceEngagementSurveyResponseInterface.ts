import {HumanResourceEngagementSurveyInterface} from "./HumanResourceEngagementSurveyInterface";
import {BaseInterface} from "../../../../utilities";

class HumanResourceEngagementSurveyResponseAnswerInterface {
}

export interface HumanResourceEngagementSurveyResponseInterface extends BaseInterface {
  respondentId: string;
  completionPercentage: number;
  survey: HumanResourceEngagementSurveyInterface;
  answers: HumanResourceEngagementSurveyResponseAnswerInterface[];
}
