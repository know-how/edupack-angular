import {BaseInterface} from "../../../shared/interfaces/BaseInterface";

export interface Group extends BaseInterface{
  id: number;
  name: string
  active: boolean
}
