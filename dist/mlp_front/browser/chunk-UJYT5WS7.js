// src/app/utilities/enums/Enums.ts
var Gender;
(function(Gender2) {
  Gender2[Gender2["MALE"] = 0] = "MALE";
  Gender2[Gender2["FEMALE"] = 1] = "FEMALE";
})(Gender || (Gender = {}));
var Title;
(function(Title2) {
  Title2[Title2["MR"] = 0] = "MR";
  Title2[Title2["MRS"] = 1] = "MRS";
  Title2[Title2["MS"] = 2] = "MS";
  Title2[Title2["DR"] = 3] = "DR";
  Title2[Title2["PROF"] = 4] = "PROF";
})(Title || (Title = {}));
var StudyMode;
(function(StudyMode2) {
  StudyMode2[StudyMode2["BLOCK_RELEASE"] = 0] = "BLOCK_RELEASE";
  StudyMode2[StudyMode2["CONVECTIONAL"] = 1] = "CONVECTIONAL";
  StudyMode2[StudyMode2["PARALLEL"] = 2] = "PARALLEL";
})(StudyMode || (StudyMode = {}));
var EducationLevel;
(function(EducationLevel2) {
  EducationLevel2[EducationLevel2["PRIMARY"] = 0] = "PRIMARY";
  EducationLevel2[EducationLevel2["SECONDARY"] = 1] = "SECONDARY";
  EducationLevel2[EducationLevel2["DIPLOMA"] = 2] = "DIPLOMA";
  EducationLevel2[EducationLevel2["DEGREE"] = 3] = "DEGREE";
  EducationLevel2[EducationLevel2["MASTERS"] = 4] = "MASTERS";
  EducationLevel2[EducationLevel2["PHD"] = 5] = "PHD";
  EducationLevel2[EducationLevel2["OTHER"] = 6] = "OTHER";
})(EducationLevel || (EducationLevel = {}));
var EmploymentType;
(function(EmploymentType2) {
  EmploymentType2[EmploymentType2["PERMENANT"] = 0] = "PERMENANT";
  EmploymentType2[EmploymentType2["CONTRACT"] = 1] = "CONTRACT";
  EmploymentType2[EmploymentType2["TEMPORARY"] = 2] = "TEMPORARY";
  EmploymentType2[EmploymentType2["INTERN"] = 3] = "INTERN";
  EmploymentType2[EmploymentType2["GRADUATE_TRAINEE"] = 4] = "GRADUATE_TRAINEE";
})(EmploymentType || (EmploymentType = {}));
var MaritalStatus;
(function(MaritalStatus2) {
  MaritalStatus2[MaritalStatus2["SINGLE"] = 0] = "SINGLE";
  MaritalStatus2[MaritalStatus2["MARRIED"] = 1] = "MARRIED";
  MaritalStatus2[MaritalStatus2["DIVORCED"] = 2] = "DIVORCED";
  MaritalStatus2[MaritalStatus2["SEPARATED"] = 3] = "SEPARATED";
  MaritalStatus2[MaritalStatus2["WIDOWED"] = 4] = "WIDOWED";
})(MaritalStatus || (MaritalStatus = {}));
var Status;
(function(Status2) {
  Status2[Status2["ACTIVE"] = 0] = "ACTIVE";
  Status2[Status2["INACTIVE"] = 1] = "INACTIVE";
  Status2[Status2["TERMINATED"] = 2] = "TERMINATED";
})(Status || (Status = {}));
var ApprovalStatus;
(function(ApprovalStatus2) {
  ApprovalStatus2[ApprovalStatus2["PENDING"] = 0] = "PENDING";
  ApprovalStatus2[ApprovalStatus2["APPROVED"] = 1] = "APPROVED";
  ApprovalStatus2[ApprovalStatus2["REJECTED"] = 2] = "REJECTED";
  ApprovalStatus2[ApprovalStatus2["RETURNED"] = 3] = "RETURNED";
})(ApprovalStatus || (ApprovalStatus = {}));
var Priority;
(function(Priority2) {
  Priority2[Priority2["HIGHEST"] = 0] = "HIGHEST";
  Priority2[Priority2["INTERMEDIATE"] = 1] = "INTERMEDIATE";
  Priority2[Priority2["LOWEST"] = 2] = "LOWEST";
})(Priority || (Priority = {}));
var RoomCondition;
(function(RoomCondition2) {
  RoomCondition2[RoomCondition2["CLEAN"] = 0] = "CLEAN";
  RoomCondition2[RoomCondition2["DIRTY"] = 1] = "DIRTY";
  RoomCondition2[RoomCondition2["UNDER_MANTAINANCE"] = 2] = "UNDER_MANTAINANCE";
})(RoomCondition || (RoomCondition = {}));
var EmploymentStatus;
(function(EmploymentStatus2) {
  EmploymentStatus2[EmploymentStatus2["NEW_APPLICANT"] = 0] = "NEW_APPLICANT";
  EmploymentStatus2[EmploymentStatus2["PROCESSED_TO_INTERVIEW"] = 1] = "PROCESSED_TO_INTERVIEW";
  EmploymentStatus2[EmploymentStatus2["ACCEPTED"] = 2] = "ACCEPTED";
  EmploymentStatus2[EmploymentStatus2["DECLINED"] = 3] = "DECLINED";
  EmploymentStatus2[EmploymentStatus2["ONLEAVE"] = 4] = "ONLEAVE";
})(EmploymentStatus || (EmploymentStatus = {}));
var Cycle;
(function(Cycle2) {
  Cycle2[Cycle2["SECONDLY"] = 0] = "SECONDLY";
  Cycle2[Cycle2["MINUTELY"] = 1] = "MINUTELY";
  Cycle2[Cycle2["HOURLY"] = 2] = "HOURLY";
  Cycle2[Cycle2["DAILY"] = 3] = "DAILY";
  Cycle2[Cycle2["WEEKLY"] = 4] = "WEEKLY";
  Cycle2[Cycle2["BI_WEEKLY"] = 5] = "BI_WEEKLY";
  Cycle2[Cycle2["MONTHLY"] = 6] = "MONTHLY";
  Cycle2[Cycle2["QUARTERTLY"] = 7] = "QUARTERTLY";
  Cycle2[Cycle2["SEMI_ANNUALLY"] = 8] = "SEMI_ANNUALLY";
  Cycle2[Cycle2["ANNUALLY"] = 9] = "ANNUALLY";
})(Cycle || (Cycle = {}));
var PayRateType;
(function(PayRateType2) {
  PayRateType2["HOURLY"] = "HOURLY";
  PayRateType2["SALARY"] = "SALARY";
  PayRateType2["COMMISSION"] = "COMMISSION";
  PayRateType2["BONUS"] = "BONUS";
  PayRateType2["OVERTIME"] = "OVERTIME";
  PayRateType2["PIECE_RATE"] = "PIECE_RATE";
  PayRateType2["CONTRACTOR"] = "CONTRACTOR";
  PayRateType2["RETAINER"] = "RETAINER";
  PayRateType2["TIPS"] = "TIPS";
})(PayRateType || (PayRateType = {}));
var PayRateTypeDisplay = {
  [PayRateType.HOURLY]: "Pay based on hours worked",
  [PayRateType.SALARY]: "Fixed pay over a specified period",
  [PayRateType.COMMISSION]: "Pay based on sales performance",
  [PayRateType.BONUS]: "Additional pay for achievements",
  [PayRateType.OVERTIME]: "Pay for hours worked beyond standard workweek",
  [PayRateType.PIECE_RATE]: "Pay based on number of units produced",
  [PayRateType.CONTRACTOR]: "Pay for independent contractors or freelancers",
  [PayRateType.RETAINER]: "Pay for ongoing services regardless of hours",
  [PayRateType.TIPS]: "Income from gratuities by customers"
};
var CalculationType;
(function(CalculationType2) {
  CalculationType2[CalculationType2["FLAT_AMOUNT"] = 0] = "FLAT_AMOUNT";
  CalculationType2[CalculationType2["HOURLY_RATE"] = 1] = "HOURLY_RATE";
  CalculationType2[CalculationType2["HOURLY_RATE_MULTIPLIER"] = 2] = "HOURLY_RATE_MULTIPLIER";
  CalculationType2[CalculationType2["PERCENTAGE_OF_GROSS"] = 3] = "PERCENTAGE_OF_GROSS";
  CalculationType2[CalculationType2["TAX_BRACKET_LOOKUP"] = 4] = "TAX_BRACKET_LOOKUP";
  CalculationType2[CalculationType2["PRORATED_SALARY"] = 5] = "PRORATED_SALARY";
})(CalculationType || (CalculationType = {}));
var PayrollStatus;
(function(PayrollStatus2) {
  PayrollStatus2[PayrollStatus2["PENDING"] = 0] = "PENDING";
  PayrollStatus2[PayrollStatus2["COMPLETED"] = 1] = "COMPLETED";
  PayrollStatus2[PayrollStatus2["CANCELLED"] = 2] = "CANCELLED";
})(PayrollStatus || (PayrollStatus = {}));

export {
  Gender,
  Title,
  StudyMode,
  EducationLevel,
  EmploymentType,
  MaritalStatus,
  ApprovalStatus,
  Priority,
  EmploymentStatus,
  Cycle,
  PayRateType,
  PayRateTypeDisplay,
  CalculationType
};
//# sourceMappingURL=chunk-UJYT5WS7.js.map
