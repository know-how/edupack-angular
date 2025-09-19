export enum Gender {
  MALE,
  FEMALE
}

export enum Title {
  MR,
  MRS,
  MS,
  DR,
  PROF
}


export enum StudyMode{
  BLOCK_RELEASE,
  CONVECTIONAL,
  PARALLEL
}

export enum EducationLevel{
  PRIMARY,
  SECONDARY,
  DIPLOMA,
  DEGREE,
  MASTERS,
  PHD,
  OTHER
}

export enum EmploymentType {
  PERMENANT,
  CONTRACT,
  TEMPORARY,
  INTERN,
  GRADUATE_TRAINEE,
}

export enum MaritalStatus {
  SINGLE,
  MARRIED,
  DIVORCED,
  SEPARATED,
  WIDOWED
}

export enum Status {
  ACTIVE,
  INACTIVE,
  TERMINATED
}

export enum ApprovalStatus{
  PENDING,
  APPROVED,
  REJECTED,
  RETURNED
}

export enum Priority {
  HIGHEST,
  INTERMEDIATE,
  LOWEST,
}

export enum RoomCondition {
  CLEAN,
  DIRTY,
  UNDER_MANTAINANCE
}

export enum EmploymentStatus {
  NEW_APPLICANT,
  PROCESSED_TO_INTERVIEW,
  ACCEPTED,
  DECLINED,
  ONLEAVE,
}

export enum Cycle {
  SECONDLY,
  MINUTELY,
  HOURLY,
  DAILY,
  WEEKLY,
  BI_WEEKLY,
  MONTHLY,
  QUARTERTLY,
  SEMI_ANNUALLY,
  ANNUALLY
}

export enum PayRateType {
  HOURLY = 'HOURLY',
  SALARY = 'SALARY',
  COMMISSION = 'COMMISSION',
  BONUS = 'BONUS',
  OVERTIME = 'OVERTIME',
  PIECE_RATE = 'PIECE_RATE',
  CONTRACTOR = 'CONTRACTOR',
  RETAINER = 'RETAINER',
  TIPS = 'TIPS'
}

export const PayRateTypeDisplay: Record<PayRateType, string> = {
  [PayRateType.HOURLY]: 'Pay based on hours worked',
  [PayRateType.SALARY]: 'Fixed pay over a specified period',
  [PayRateType.COMMISSION]: 'Pay based on sales performance',
  [PayRateType.BONUS]: 'Additional pay for achievements',
  [PayRateType.OVERTIME]: 'Pay for hours worked beyond standard workweek',
  [PayRateType.PIECE_RATE]: 'Pay based on number of units produced',
  [PayRateType.CONTRACTOR]: 'Pay for independent contractors or freelancers',
  [PayRateType.RETAINER]: 'Pay for ongoing services regardless of hours',
  [PayRateType.TIPS]: 'Income from gratuities by customers'
};

export enum CalculationType {
  // Represents a fixed, flat amount (e.g., a standard deduction, a one-time bonus)
  FLAT_AMOUNT,

  // Represents a value calculated from an hourly rate and hours worked
  HOURLY_RATE,

  // Represents a value calculated from an hourly rate, hours worked, and a multiplier (e.g., overtime at 1.5x)
  HOURLY_RATE_MULTIPLIER,

  // Represents a value calculated as a percentage of gross earnings
  PERCENTAGE_OF_GROSS,

  // Represents a complex tax calculation using tax brackets
  TAX_BRACKET_LOOKUP,

  // Represents a value based on a prorated annual salary
  PRORATED_SALARY

}

export enum PayrollStatus {
  PENDING,
  COMPLETED,
  CANCELLED
}


