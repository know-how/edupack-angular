import { BaseInterface } from "../../../utilities";
import { AdmissionProgram } from "./admission-program.interface";
import { AdmissionSession } from "./admission-session.interface";

export interface ProgramQuota extends BaseInterface {
    session: AdmissionSession;
    program: AdmissionProgram;
    totalSeats: number;
    reservedSeats: number;
    waitlistLimit: number;
    currentAdmittedCount: number;
}
