import { CurriculumProgramInterface } from "./curriculum-program-interface";
import { CurriculumOutcomeInterface } from "./curriculum-outcome-interface";
import { EmployeeInterface } from "../../human-resource/hr/interfaces";
import { BaseInterface } from "../../../utilities";

export interface CurriculumCourseInterface extends BaseInterface {
  title: string,
  code: string,
  description: string,
  syllabus: string,
  curriculumProgram: CurriculumProgramInterface,
  curriculumOutcome: CurriculumOutcomeInterface,
  instructor?: EmployeeInterface,
  prerequisites?: CurriculumCourseInterface[]
}
