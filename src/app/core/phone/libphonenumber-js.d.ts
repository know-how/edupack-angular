declare module 'libphonenumber-js/max' {
    export interface PhoneNumber {
        country?: string;
        nationalNumber: string;
        number: string;
        isValid(): boolean;
        isPossible(): boolean;
        getType?(): string;
    }

    export function getCountries(): string[];
    export function getCountryCallingCode(country: string): string;
    export function parsePhoneNumberFromString(text: string, defaultCountry?: string): PhoneNumber | undefined;
    export function isValidPhoneNumber(text: string, defaultCountry?: string): boolean;
}
