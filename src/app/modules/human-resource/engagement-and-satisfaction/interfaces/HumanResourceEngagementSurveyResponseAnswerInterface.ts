import {HumanResourceEngagementQuestionInterface} from "./HumanResourceEngagementQuestionInterface";
import {
  HumanResourceEngagementAnswerCategoryOptionInterface
} from "./HumanResourceEngagementAnswerCategoryOptionInterface";
import {BaseInterface} from "../../../../utilities";

export interface HumanResourceEngagementSurveyResponseAnswerInterface extends BaseInterface {
  surveyResponse: any; // Using `any` to avoid circular dependency
  question: HumanResourceEngagementQuestionInterface;
  answerText: string;
  chosenOptions: HumanResourceEngagementAnswerCategoryOptionInterface[];
}
