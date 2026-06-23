import { BaseInterface } from "../../../utilities";
import { CurriculumProgramInterface } from "../../curriculum/interfaces/curriculum-program-interface";

export interface AdmissionProgram extends BaseInterface {
    applicationStartDate: string;
    applicationClosingDate: string;
    program: CurriculumProgramInterface;
    active?: boolean;
}
