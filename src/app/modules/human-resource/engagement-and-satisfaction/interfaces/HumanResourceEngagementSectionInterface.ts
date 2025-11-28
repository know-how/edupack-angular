import {HumanResourceEngagementQuestionInterface} from "./HumanResourceEngagementQuestionInterface";
import {BaseInterface} from "../../../../utilities";

export interface HumanResourceEngagementSectionInterface extends BaseInterface {
  name: string;
  questions: HumanResourceEngagementQuestionInterface[];
}
