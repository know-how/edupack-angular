import {BaseInterface} from "../../../utilities";
import {CurriculumRubicInterface} from "./curriculum-rubic-interface";

export interface CurriculumGradingCriteriaInterface extends BaseInterface{
  title: string,
  description : string,
  weight : number,
  rubics : CurriculumRubicInterface[]
}
