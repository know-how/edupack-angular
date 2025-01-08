import {systemSettingsMenu} from "../../modules/system-admin/system-settings.menu";
import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";


export interface Module {
  name: string;
  routes: Route[]
}
export interface Route {
  name: string;
  path: string;
}

function transformNavItems(menu: NavItem[], moduleName: string): Module {
  const routes = menu
    .filter(item => item.displayName && item.route)
    .map(item => ({name: item.displayName , path: item.route} as Route));

  return { name: moduleName, routes: routes };

}

export const modules: Module[] = [
  transformNavItems(systemSettingsMenu, 'System Settings'),
  // transformNavItems(admissionMenu, 'Admission'),
]
