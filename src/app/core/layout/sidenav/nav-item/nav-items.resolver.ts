import { ResolveFn } from '@angular/router';
import {systemSettingsMenu} from "../../../../modules/system-admin/system-settings.menu";
import {hrMenu} from "../../../../modules/human-resource/hr/hr.menu";
import {recruitmentMenu} from "../../../../modules/human-resource/recruitment/recruitment.menu";
import {admissionMenu} from "../../../../modules/admission/admissin.menu";
import {curriculumMenu} from "../../../../modules/curriculum/curriculum.menu";

export const navItemsResolver: ResolveFn<any> = (route, state) => {
  const url = state.url;
  if (url.includes('system-settings')){
    return systemSettingsMenu;
  }
  if (url.includes('hr')){
    return hrMenu;
  }
  if (url.includes('recruitment')){
    return recruitmentMenu;
  }
  if (url.includes('admissions')){
    return admissionMenu;
  }
  if (url.includes('curriculum')){
    return curriculumMenu;
  }
  return {};
};
