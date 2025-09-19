import {HolidayDefinitionInterface} from "./HolidayDefinitionInterface";
import {BaseInterface} from "../../../utilities";

export interface HolidayInterface extends BaseInterface {
  date: string; // e.g., "2024-12-25"
  definition: HolidayDefinitionInterface;
}
