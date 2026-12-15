import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const paymentPlanMenu: NavItem[] = [
  { navCap: 'Payment Plans' },
  {
    displayName: 'Payment Plans',
    iconName: 'event_repeat',
    route: '/payment-plans',
    componentLoader: () => import('./payment-plan.component').then(m => m.PaymentPlanComponent)
  },
];
