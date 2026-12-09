import {BaseInterface} from "../../../utilities";
import {CurriculumCategoryInterface} from "./curriculum-category-interface";
import {CurriculumGradingCriteriaInterface} from "./curriculum-grading-criteria-interface";

export interface CurriculumOutcomeInterface extends BaseInterface{
  title : string,
  description: string,
  level : string,
  assessmentMethod: string,
  category : CurriculumCategoryInterface,
  grading?: CurriculumGradingCriteriaInterface,

}
