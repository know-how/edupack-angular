import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const paymentMethodMenu: NavItem[] = [
    {
        navCap: 'Payment Methods',
    },
    {
        displayName: 'Payment Methods',
        iconName: 'credit_card',
        route: '/parameters/payment-methods',
        componentLoader: () => import('./payment-methods.component').then(m => m.PaymentMethodsComponent)
    }
];
