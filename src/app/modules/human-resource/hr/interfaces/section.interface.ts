import {BaseInterface} from "../../../../utilities";
import {SubDepartmentInterface} from "./sub-department.interface";

export interface SectionInterface  extends BaseInterface {
    name: string
    code: string
    description: string;
    subDepartment: SubDepartmentInterface
}
