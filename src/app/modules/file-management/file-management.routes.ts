import {RouterModule, Routes} from "@angular/router";
import {FileManagementComponent} from "./file-management.component";
import {NgModule} from "@angular/core";

export const fileManagementRoutes: Routes =[
  {path:"", component:FileManagementComponent},
];

@NgModule({
  imports: [RouterModule.forChild(fileManagementRoutes)],
  exports: [RouterModule],
})
export class FileManagementRoutes { }
