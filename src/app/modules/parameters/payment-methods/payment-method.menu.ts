import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { PaymentMethodsComponent } from "./payment-methods.component";

export const paymentMethodMenu: NavItem[] = [
    {
        navCap: 'Payment Methods',
    },
    {
        displayName: 'Payment Methods',
        iconName: 'credit_card',
        route: '/parameters/payment-methods',
        component: PaymentMethodsComponent
    }
];
