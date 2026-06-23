export interface Holiday {
    id?: number;
    name: string;
    countryCode: string; // ISO 2-letter code
    isRecurring: boolean;
    recurrenceDayOfMonth?: number;
    recurrenceMonth?: number;
    type?: string;     // NATIONAL, RELIGIOUS, etc.
    appliesTo?: string; // ALL, STUDENTS_ONLY, STAFF_ONLY
    isPaid?: boolean;
}
