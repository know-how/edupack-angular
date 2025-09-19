import {BaseInterface} from "../../../utilities";
import {SubDepartmentInterface} from "../../human-resource/hr/interfaces";
import {StudyMode} from "../../../utilities/enums/Enums";
import {CurriculumOutcomeInterface} from "./curriculum-outcome-interface";

export interface CurriculumProgramInterface extends BaseInterface{
  code: string,
  name: string,
  duration: string,
  curriculumOutcome?: CurriculumOutcomeInterface,
  subDepartment?: SubDepartmentInterface,
  studyMode : StudyMode,
  description : string
}
