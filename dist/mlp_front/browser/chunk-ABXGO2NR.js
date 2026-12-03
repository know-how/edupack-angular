// src/app/modules/billing/billing.menu.ts
var billingMenu = [
  {
    navCap: "Billing"
  },
  {
    displayName: "Dashboard",
    iconName: "ti-home",
    route: "/billing"
  },
  {
    displayName: "Student Accounts",
    iconName: "ti-id-badge",
    route: "/billing/accounts",
    componentLoader: () => import("./chunk-2QVNEUCA.js").then((m) => m.StudentAccountsComponent)
  },
  {
    displayName: "Invoices",
    iconName: "ti-receipt",
    route: "/billing/invoices",
    componentLoader: () => import("./chunk-BWXLARCP.js").then((m) => m.InvoicesComponent)
  },
  {
    displayName: "Credit Notes",
    iconName: "ti-arrow-down-circle",
    route: "/billing/credit-notes",
    componentLoader: () => import("./chunk-CQEG4CH2.js").then((m) => m.CreditNotesComponent)
  },
  {
    displayName: "Debit Notes",
    iconName: "ti-arrow-up-circle",
    route: "/billing/debit-notes",
    componentLoader: () => import("./chunk-5SDNS5WF.js").then((m) => m.DebitNotesComponent)
  },
  {
    displayName: "Payment Allocations",
    iconName: "ti-wallet",
    route: "/billing/allocations",
    componentLoader: () => import("./chunk-FIBHUBIJ.js").then((m) => m.PaymentAllocationsComponent)
  },
  {
    displayName: "Billing Runs",
    iconName: "ti-loop",
    route: "/billing/runs",
    componentLoader: () => import("./chunk-DECV4D7Z.js").then((m) => m.BillingRunsComponent)
  }
];

export {
  billingMenu
};
//# sourceMappingURL=chunk-ABXGO2NR.js.map
