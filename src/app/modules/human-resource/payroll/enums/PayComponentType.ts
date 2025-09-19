export enum PayComponentType {
  // Core System-critical types
  BASE_SALARY = 'BASE_SALARY',
  INCOME_TAX = 'INCOME_TAX',

  // Other potential system-critical tax types
  SOCIAL_SECURITY_TAX = 'SOCIAL_SECURITY_TAX',
  MEDICARE_TAX = 'MEDICARE_TAX',

  // General types for user-defined components
  GENERIC_EARNING = 'GENERIC_EARNING',
  GENERIC_PRE_TAX_DEDUCTION = 'GENERIC_PRE_TAX_DEDUCTION',
  GENERIC_POST_TAX_DEDUCTION = 'GENERIC_POST_TAX_DEDUCTION',
  GENERIC_CONTRIBUTION = 'GENERIC_CONTRIBUTION',

  // Specific but configurable earning types
  OVERTIME_PAY = 'OVERTIME_PAY',
  BONUS = 'BONUS',
  COMMISSION = 'COMMISSION',
  HAZARD_PAY = 'HAZARD_PAY',

  // Specific but configurable deduction types
  HEALTH_INSURANCE = 'HEALTH_INSURANCE',
  RETIREMENT_PLAN_CONTRIBUTION = 'RETIREMENT_PLAN_CONTRIBUTION',
  UNION_DUES = 'UNION_DUES',
  CHILD_SUPPORT = 'CHILD_SUPPORT',
  LOAN_REPAYMENT = 'LOAN_REPAYMENT',

  // Other configurable types
  GIFT_CARD = 'GIFT_CARD',
  REIMBURSEMENT = 'REIMBURSEMENT',
  ALLOWANCE = 'ALLOWANCE',
}

/**
 * Determines if a component type is a core system type that has special
 * hardcoded logic in the backend calculation service.
 * @param type The PayComponentType to check.
 */
export function isCoreSystemComponent(type: PayComponentType): boolean {
  return [
    PayComponentType.BASE_SALARY,
    PayComponentType.INCOME_TAX,
    // Add other taxes if your backend logic specifically looks for them by name
    // PayComponentType.SOCIAL_SECURITY_TAX,
    // PayComponentType.MEDICARE_TAX,
  ].includes(type);
}
