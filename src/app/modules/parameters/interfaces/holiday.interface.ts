export interface Holiday {
    id?: number;
    name: string;
    countryCode: string; // ISO 2-letter code
    recurring?: boolean;
    isRecurring?: boolean;
    recurrenceDayOfMonth?: number | null;
    recurrenceMonth?: number | null;
    holidayType?: any; // Public Holiday, etc.
    holidayTypeName?: string;
    type?: string;
    country?: any;
    appliesTo?: string; // ALL, STUDENTS_ONLY, STAFF_ONLY
    paid?: boolean;
    isPaid?: boolean;
    deleted?: boolean;
    active?: boolean;
}
