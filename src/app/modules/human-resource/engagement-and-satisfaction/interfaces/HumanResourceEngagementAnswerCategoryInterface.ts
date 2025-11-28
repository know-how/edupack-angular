import {BaseInterface} from "../../../../utilities";
import {
  HumanResourceEngagementAnswerCategoryOptionInterface
} from "./HumanResourceEngagementAnswerCategoryOptionInterface";

export interface HumanResourceEngagementAnswerCategoryInterface extends BaseInterface {
  category: string;
  options: HumanResourceEngagementAnswerCategoryOptionInterface[];
}
