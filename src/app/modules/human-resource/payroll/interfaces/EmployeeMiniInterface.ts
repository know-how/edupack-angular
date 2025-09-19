export interface EmployeeMiniInterface {
  id: number;
  ecnumber: string;
  firstname: string;
  lastname: string;

  // Nested objects should also contain only the necessary fields.
  // Using optional properties (?) makes the interface more robust.
  position?: {
    title?: string;
    grade?: {
      grade?: string;
    };
  };

  department?: {
    title?: string;
  };

  subDepartment?: {
    name?: string;
  };

  section?: {
    name?: string;
  };
}
