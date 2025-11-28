import {BaseInterface} from "../../../../utilities";
import {HumanResourceEngagementAnswerCategoryInterface} from "./HumanResourceEngagementAnswerCategoryInterface";
import {HumanResourceEngagementSectionInterface} from "./HumanResourceEngagementSectionInterface";
import {QuestionType} from "./enums/EngagementEnums";

export interface HumanResourceEngagementQuestionInterface extends BaseInterface {
  question: string;
  type: QuestionType;
  isRequired: boolean;
  section: HumanResourceEngagementSectionInterface;
  answerCategory: HumanResourceEngagementAnswerCategoryInterface;
  options?: string[];
}
