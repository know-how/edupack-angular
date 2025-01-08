export interface BaseInterface {
  id?: number | null;
  createdBy?: number | null;
  lastModifiedBy?: number | null;
  lastModifiedDate?: string | null;
  createdDate?: string | null;
  version?: number | null;
  deleted?: boolean | null;
  active?: boolean | null;
}
