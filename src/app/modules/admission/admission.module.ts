import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {NAV_ITEMS} from "../../core/layout/sidenav/nav-items.token";
import {SystemSettingsRoutes} from "../system-admin/system-settings.routes";
import {systemSettingsMenu} from "../system-admin/system-settings.menu";


@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    SystemSettingsRoutes
  ],
  providers: [
    { provide: NAV_ITEMS, useValue: systemSettingsMenu }
  ]
})
export class AdmissionModule { }
