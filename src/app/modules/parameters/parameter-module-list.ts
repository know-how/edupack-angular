import { ModuleList } from "../home/card-list/ModuleList";

export const parametersModuleList: ModuleList[] = [

    // =======================================================
    // ==                Core Parameters Functions                  ==
    // =======================================================
    {
        displayName: 'Institute',
        iconName: 'business', // Represents the organization/headquarters entity
        category: 'Parameters',
        route: '/parameters/institute',
    },
    {
        displayName: 'Campus', // Fixed typo from Cumpas
        iconName: 'location_city', // Represents a specific branch, campus, or city location
        category: 'Parameters',
        route: '/parameters/campus',
    },
    {
        displayName: 'Holidays',
        iconName: 'event_note', // Standard icon for calendars, schedules, and events
        category: 'Parameters',
        route: '/parameters/holidays',
    },
    {
        displayName: 'Banks Management',
        iconName: 'account_balance', // The standard Material icon for Banks/Institutions
        category: 'Parameters',
        route: '/parameters/banks',
    },
    {
        displayName: 'Payment Methods',
        iconName: 'credit_card', // Represents cards, transactions, and payment types
        category: 'Parameters',
        route: '/parameters/payment-methods',
    },
    {
        displayName: 'Country',
        iconName: 'public', // Represents global/world/countries
        category: 'Parameters',
        route: '/parameters/country',
    },
    {
        displayName: 'Currency',
        iconName: 'monetization_on', // Represents money/currency
        category: 'Parameters',
        route: '/parameters/currency',
    },
    {
        displayName: 'Units of Measurement',
        iconName: 'straighten',
        category: 'Parameters',
        route: '/parameters/units-of-measurement',
    },
]