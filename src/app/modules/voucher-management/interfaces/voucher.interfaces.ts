export type VoucherStage = {
  id?: number;
  name: string;
  priority?: number | null;
  allocation?: string | null;
  active?: boolean;
  deleted?: boolean;
};

export type VoucherClassification = {
  id?: number;
  title: string;
  status?: string | null;
  active?: boolean;
  deleted?: boolean;
};


export type Voucher = {
  id?: number;
  departmentId?: number | null;
  dateRequested?: string | null;
  description?: string | null;
  initiator?: string | null;
  category?: string | null;
  stage?: VoucherStage | null;
  type?: string | null;
  status?: string | null;
  beneficiary?: string | null;
  beneficiaryAccount?: string | null;
  voteCode?: string | null;
  budgetQuery?: string | null;
  sourceAccount?: string | null;
  hasTax?: string | null;
  voucherAmount?: number | null;
  orderNo?: number | null;
  contractNo?: string | null;
  invoiceNo?: string | null;
  deliveryDate?: string | null;
  voucherNumber?: string | null;
  demoted?: string | null;
  reversed?: string | null;
  classification?: VoucherClassification | null;
};

export type VoucherPage = {
  content: Voucher[];
  totalElements: number;
  totalPages?: number;
  size?: number;
  number?: number;
};

export type VoucherDashboard = {
  countsByStatus: Record<string, number>;
  totalVouchers: number;
  totalPaid: number;
};

export type VoucherHistory = {
  id?: number;
  approver?: string | null;
  stageId?: number | null;
  actionDate?: string | null;
  comment?: string | null;
  outcome?: string | null;
};

export type VoucherAttachment = {
  id?: number;
  attachmentType?: string | null;
  path: string;
  notes?: string | null;
};

export type VoucherBankChange = {
  id?: number;
  voucher?: Voucher | null;
  oldAccount?: string | null;
  newAccount?: string | null;
  requestedBy?: string | null;
  status?: string | null;
  notes?: string | null;
  approvedBy?: string | null;
};

export type VoucherVirement = {
  id?: number;
  amount?: number | null;
  debitVoteCode?: string | null;
  creditVoteCode?: string | null;
  description?: string | null;
  status?: string | null;
  authorisedBy?: string | null;
  postedBy?: string | null;
};

export type VoucherStageApprover = {
  id?: number;
  stage?: VoucherStage | null;
  employeeId?: number | null;
  employeeId2?: number | null;
};

export type CreateVoucherRequest = {
  departmentId?: number | null;
  dateRequested?: string | null;
  description?: string | null;
  initiator?: string | null;
  category?: string | null;
  type?: string | null;
  beneficiary?: string | null;
  beneficiaryAccount?: string | null;
  voteCode?: string | null;
  budgetQuery?: string | null;
  sourceAccount?: string | null;
  hasTax?: string | null;
  voucherAmount?: number | null;
  contractNo?: string | null;
  invoiceNo?: string | null;
  deliveryDate?: string | null;
  classificationId?: number | null;
};

export type CreateOrderVoucherRequest = {
  departmentId?: number | null;
  dateRequested?: string | null;
  description?: string | null;
  initiator?: string | null;
  type?: string | null;
  beneficiary?: string | null;
  beneficiaryAccount?: string | null;
  voteCode?: string | null;
  budgetQuery?: string | null;
  sourceAccount?: string | null;
  hasTax?: string | null;
  voucherAmount?: number | null;
  orderNo: number;
  contractNo?: string | null;
  invoiceNo?: string | null;
  deliveryDate?: string | null;
  classificationId?: number | null;
};

export type VoucherDecisionRequest = {
  approver: string;
  comment?: string | null;
};

export type PayVoucherRequest = {
  amount?: number | null;
  paymentDate?: string | null;
  sourceAccount?: string | null;
  reference?: string | null;
  paidBy?: string | null;
};

export type AddVoucherAttachmentRequest = {
  attachmentType?: string | null;
  path: string;
  notes?: string | null;
};

export type RequestVoucherBankChangeRequest = {
  oldAccount?: string | null;
  newAccount: string;
  requestedBy?: string | null;
  notes?: string | null;
};

export type BankChangeDecisionRequest = {
  approvedBy?: string | null;
};

export type CreateVirementRequest = {
  amount: number;
  debitVoteCode?: string | null;
  creditVoteCode?: string | null;
  description?: string | null;
  authorisedBy?: string | null;
};

export type VirementDecisionRequest = {
  authorisedBy?: string | null;
};

export type CreateVoucherStageRequest = {
  name: string;
  priority?: number | null;
  allocation?: string | null;
};

export type UpdateVoucherStageRequest = {
  name?: string | null;
  priority?: number | null;
  allocation?: string | null;
};

export type AddVoucherStageApproverRequest = {
  employeeId?: number | null;
  employeeId2?: number | null;
};

export type CreateVoucherClassificationRequest = {
  title: string;
  status?: string | null;
};


export type FinancialVoteLine = {
  id?: number;
  voteCode?: string;
  description?: string;
  costCenterName?: string | null;
  budgetAmount?: number;
  debitTotal?: number;
  availableBalance?: number;
  status?: string | null;
};
