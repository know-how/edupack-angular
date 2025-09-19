import {BaseInterface} from "../../../../utilities";
import {LeaveAttachmentTypeInterface} from "./LeaveAttachmentTypeInterface";

export interface LeaveTypeInterface extends BaseInterface{
  name:string,
  description: string,
  eligibilityCriteria: string,
  duration: number,
  isPaid: boolean,
  accrualRate: number,
  maximumAccumulation: number,
  documentationRequirements: LeaveAttachmentTypeInterface[],
  carryoverAllowed: boolean,
  usageRestrictions: string
}
