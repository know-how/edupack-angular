import {CurriculumCourseInterface} from "./curriculum-course-interface";
import {BaseInterface} from "../../../utilities";

export interface CurriculumCourseResourcesInterface extends BaseInterface{
  name: string,
  courseVideoLink: string,
  elibraryLink : string
  curriculumCourse : CurriculumCourseInterface
}
