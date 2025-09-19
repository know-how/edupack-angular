import {BaseInterface} from "../../../utilities/interfaces/BaseInterface";

export interface Group extends BaseInterface{
  id: number;
  name: string
  active: boolean
}
