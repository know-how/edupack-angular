import {BaseInterface} from "../../../utilities";
import {CurriculumGradingCriteriaInterface} from "./curriculum-grading-criteria-interface";

export interface CurriculumRubicInterface extends BaseInterface{
  title : string,
  description : string,
  level : number,
  gradingCriteria: CurriculumGradingCriteriaInterface
}
