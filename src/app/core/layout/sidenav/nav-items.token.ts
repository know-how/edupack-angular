import {NavItem} from "./nav-item/nav-item";
import {InjectionToken} from "@angular/core";

export const NAV_ITEMS = new InjectionToken<NavItem[]>('Navigation Items');
