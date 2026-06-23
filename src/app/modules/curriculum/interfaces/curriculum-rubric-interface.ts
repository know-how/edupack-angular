import { BaseInterface } from "../../../utilities";
import { CurriculumGradingCriteriaInterface } from "./curriculum-grading-criteria-interface";

export interface CurriculumRubricInterface extends BaseInterface {
  title: string,
  description: string,
  level: number,
  gradingCriteria: CurriculumGradingCriteriaInterface
}
