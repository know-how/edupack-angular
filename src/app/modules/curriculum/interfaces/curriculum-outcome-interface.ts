import {BaseInterface} from "../../../utilities";
import {CurriculumCategoryInterface} from "./curriculum-category-interface";

export interface CurriculumOutcomeInterface extends BaseInterface{
  title : string,
  description: string,
  level : string,
  assessmentMethod: string,
  category : CurriculumCategoryInterface,

}
