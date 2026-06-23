import { NgModule } from "@angular/core";
import { HrRoutes } from "./hr.routes";
import { NAV_ITEMS } from "../../../core/layout/sidenav/nav-items.token";
import { hrMenu } from "./hr.menu";

@NgModule({
  declarations: [],
  imports: [
    HrRoutes,
  ]
  // providers: [
  //   { provide: NAV_ITEMS, useValue: hrMenu }
  // ]
})
export class HrModule {

}
