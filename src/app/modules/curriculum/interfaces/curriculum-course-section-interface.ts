import {BaseInterface} from "../../../utilities";
import {CurriculumProgramInterface} from "./curriculum-program-interface";
import {CurriculumOutcomeInterface} from "./curriculum-outcome-interface";
import {EmployeeInterface} from "../../human-resource/hr/interfaces";

export interface CurriculumCourseSectionInterface extends BaseInterface{
  curriculumProgram : CurriculumProgramInterface,
  curriculumOutcome : CurriculumOutcomeInterface,
  employees : EmployeeInterface[],
  title : string,
  code : string
}
