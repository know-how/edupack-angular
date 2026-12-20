export interface Vehicle {
    id?: number;
    registrationNumber: string;
    make: string;
    model: string;
    modelYear?: number;
    color?: string;
    vehicleType?: string;
    fuelType?: string;
    capacity?: number;
    currentMileage?: number;
    insuranceExpiry?: string;
    licenseExpiry?: string;
    status?: string;
    assignedDriver?: string;
    notes?: string;
    // Fixed-asset register linkage
    assetId?: number;
    assetNumber?: string;
    assetStatus?: string;
    campusId?: number;
    campusName?: string;
    locationId?: number;
    costCenterId?: number;
    departmentId?: number;
    fundSource?: string;
    acquisitionCost?: number;
    acquisitionDate?: string;
    usefulLifeMonths?: number;
    residualValue?: number;
    depreciationMethod?: string;
    budgetId?: number;
    creditAccountNumber?: string;
    capitalize?: boolean;
    transferReason?: string;
    transferEffectiveDate?: string;
    fundingClearanceReference?: string;
}

export interface VehicleRequest {
    id?: number;
    requestReference?: string;
    requestedBy: string;
    department?: string;
    purpose: string;
    destination?: string;
    passengerCount?: number;
    dateNeeded?: string;
    returnDate?: string;
    status?: string;
    vehicleId?: number;
    vehicle?: Vehicle;
    driverName?: string;
    approvedBy?: string;
    approvalDate?: string;
    approvalComment?: string;
    tripStartOdometer?: number;
    tripEndOdometer?: number;
}

export interface VehicleDailyLog {
    id?: number;
    logDate: string;
    vehicleId: number;
    vehicle?: Vehicle;
    driverName?: string;
    startOdometer?: number;
    endOdometer?: number;
    distanceTravelled?: number;
    fuelLitres?: number;
    fuelCost?: number;
    maintenanceNotes?: string;
    tripPurpose?: string;
    requestId?: number;
}

export interface VehicleRequestDecision {
    comment?: string;
    vehicleId?: number;
    driverName?: string;
}

export interface MaintenanceScheduleItem {
    vehicleId: number;
    registrationNumber: string;
    make: string;
    model: string;
    vehicleType?: string;
    status?: string;
    /** LICENSE | INSURANCE */
    documentType: string;
    expiryDate: string;
    daysRemaining: number;
}

export interface FleetDashboardStats {
    totalVehicles: number;
    availableVehicles: number;
    inUseVehicles: number;
    maintenanceVehicles: number;
    pendingRequests: number;
    approvedRequests: number;
    completedRequestsThisMonth: number;
    totalMileage: number;
    vehiclesByType: Record<string, number>;
}

export interface VehicleDriver {
    id?: number;
    name: string;
    licenseClass?: string;
    licenseNumber?: string;
    licenseCopyUrl?: string;
}

export interface VehicleExpense {
    id?: number;
    expenseDate: string;
    vehicleId?: number;
    vehicle?: Vehicle;
    lastClosingMileage?: number;
    expenseType?: string;
    description?: string;
    expenseCost?: number;
    notes?: string;
    capitalized?: boolean;
    budgetId?: number;
    journalEntryId?: number;
    assetMaintenanceId?: number;
    creditAccountNumber?: string;
}

export interface VehicleExpenseSummary {
    totalCost: number;
    count: number;
}

export interface CurrentVehicleLicense {
    id?: number;
    vehicleId?: number;
    vehicle?: Vehicle;
    licenseType?: string;
    validFrom?: string;
    validUntil?: string;
}

export interface VehicleManagerDetail {
    id?: number;
    name: string;
    email?: string;
    phoneNumber?: string;
}

export const VEHICLE_TYPES = ['SEDAN', 'SUV', 'VAN', 'MINIBUS', 'BUS', 'TRUCK', 'PICKUP'] as const;
export const VEHICLE_FUELS = ['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID'] as const;
export const VEHICLE_STATUSES = ['AVAILABLE', 'IN_USE', 'MAINTENANCE', 'RETIRED'] as const;
export const REQUEST_STATUSES = ['REQUESTED', 'APPROVED', 'REJECTED', 'ASSIGNED', 'COMPLETED', 'CANCELLED'] as const;
