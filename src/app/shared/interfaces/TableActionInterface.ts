import {TableDataItemInterface} from "./TableDataItemInterface";

export interface TableActionInterface {
  label: string;
  icon: string;
  color: string;
  function: (data: TableDataItemInterface) => void;
}
