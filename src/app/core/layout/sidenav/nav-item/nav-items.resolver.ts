import { ResolveFn } from '@angular/router';
import {systemSettingsMenu} from "../../../../modules/system-admin/system-settings.menu";
import {hrMenu} from "../../../../modules/human-resource/hr/hr.menu";
import {recruitmentMenu} from "../../../../modules/human-resource/recruitment/recruitment.menu";
import {admissionMenu} from "../../../../modules/admission/admission.menu";
import {curriculumMenu} from "../../../../modules/curriculum/curriculum.menu";
import {hostelManagementMenu} from "../../../../modules/hostel-management/hostel-management.menu";
import {leaveMenu} from "../../../../modules/human-resource/leave/leave.menu";
import {fileManagementMenu} from "../../../../modules/file-management/file-management.menu";
import {payrollManagementMenu} from "../../../../modules/human-resource/payroll/payroll-management.menu";

// export const navItemsResolver: ResolveFn<any> = (route, state) => {
//   const url = state.url;
//   if (url.includes('system-settings')){
//     return systemSettingsMenu;
//   }
//   if (url.includes('hr')){
//     return hrMenu;
//   }
//   if (url.includes('recruitment')){
//     return recruitmentMenu;
//   }
//   if (url.includes('leave')){
//     return leaveMenu;
//   }
//   if (url.includes('payroll')){
//     return payrollManagementMenu;
//   }
//   if (url.includes('admissions')){
//     return admissionMenu;
//   }
//   if (url.includes('curriculum')){
//     return curriculumMenu;
//   }
//   if (url.includes('hostel')){
//     return hostelManagementMenu;
//   }
//   if (url.includes('hostel')){
//     return hostelManagementMenu;
//   }
//   if (url.includes('fleet')){
//     return hostelManagementMenu;
//   }
//   if (url.includes('file')){
//     return fileManagementMenu;
//   }
//   return {};
// };

//New Implementation
// export const navItemsResolver: ResolveFn<any> = (route, state) => {
//   const url = state.url;
//
//   if (url.includes('/system-settings')) return systemSettingsMenu;
//   if (url.includes('/hr')) return hrMenu;
//   if (url.includes('/recruitment')) return recruitmentMenu;
//   if (url.includes('/leave')) return leaveMenu;
//   if (url.includes('/payroll')) return payrollManagementMenu;
//   if (url.includes('/admissions')) return admissionMenu;
//   if (url.includes('/curriculum')) return curriculumMenu;
//   if (url.includes('/hostel')) return hostelManagementMenu;
//   // if (url.includes('/fleet')) return fleetManagementMenu; // Assuming a different menu
//   if (url.includes('/file')) return fileManagementMenu;
//
//   return {}; // Default or dashboard menu
// };
