import {CurriculumCourseInterface} from "./curriculum-course-interface";
import {BaseInterface} from "../../../shared";

export interface CurriculumCourseResourcesInterface extends BaseInterface{
  name: string,
  courseVideoLink: string,
  elibraryLink : string
  curriculumCourse : CurriculumCourseInterface
}
