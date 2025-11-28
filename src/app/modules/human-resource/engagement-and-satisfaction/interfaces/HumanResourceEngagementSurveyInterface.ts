import {BaseInterface} from "../../../../utilities";
import {HumanResourceEngagementSectionInterface} from "./HumanResourceEngagementSectionInterface";
import {HumanResourceEngagementAnalysisResultInterface} from "./HumanResourceEngagementAnalysisResultInterface";
import {SurveyType} from "./enums/EngagementEnums";

export interface HumanResourceEngagementSurveyInterface extends BaseInterface {
  title: string;
  description: string;
  type: SurveyType;
  status: boolean;
  sections: HumanResourceEngagementSectionInterface[];
  analysisResult: HumanResourceEngagementAnalysisResultInterface;
}
