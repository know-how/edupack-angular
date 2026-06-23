import { BaseInterface } from "../../../utilities";
import { CurriculumRubricInterface } from "./curriculum-rubric-interface";

export interface CurriculumGradingCriteriaInterface extends BaseInterface {
  title: string,
  description: string,
  weight: number,
  rubrics: CurriculumRubricInterface[]
}
