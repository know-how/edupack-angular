import {CurriculumProgramInterface} from "./curriculum-program-interface";
import {CurriculumOutcomeInterface} from "./curriculum-outcome-interface";
import {EmployeeInterface} from "../../human-resource/hr/interfaces";
import {BaseInterface} from "../../../shared";

export interface CurriculumCourseInterface extends BaseInterface{
  title: string,
  code : string,
  description: string,
  syllabus: string,
  curriculumProgram: CurriculumProgramInterface,
  curriculumOutcome: CurriculumOutcomeInterface,
  instructor: EmployeeInterface,
}
