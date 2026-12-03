import { getCountries, getCountryCallingCode, parsePhoneNumberFromString } from 'libphonenumber-js/max';

export interface PhoneCountry {
    iso2: string;
    name: string;
    dial: string;
    flag: string;
}

export interface PhoneValidation {
    valid: boolean;
    message: string;
    operator?: string;
}

export const DEFAULT_PHONE_COUNTRY = 'ZW';

/** Digits that are not trunk prefixes (the leading 0 is part of the number). */
const NO_TRUNK_PREFIX = new Set(['IT', 'SM', 'VA']);

/** Zimbabwe mobile network destination codes (POTRAZ). */
const ZW_OPERATORS: Record<string, string> = {
    '71': 'NetOne',
    '72': 'NetOne',
    '73': 'Telecel',
    '77': 'Econet',
    '78': 'Econet',
    '79': 'Econet'
};

const NAME_OVERRIDES: Record<string, string> = {
    AC: 'Ascension Island',
    TA: 'Tristan da Cunha',
    XK: 'Kosovo',
    BQ: 'Caribbean Netherlands'
};

const regionNames = (() => {
    try {
        const DisplayNames = (Intl as any).DisplayNames;
        return DisplayNames ? new DisplayNames(['en'], { type: 'region' }) : null;
    } catch {
        return null;
    }
})();

function toFlag(iso2: string): string {
    if (!/^[A-Za-z]{2}$/.test(iso2)) {
        return '🌐';
    }
    return iso2.toUpperCase().replace(/./g, character =>
        String.fromCodePoint(127397 + character.charCodeAt(0)));
}

function countryName(iso2: string): string {
    if (NAME_OVERRIDES[iso2]) {
        return NAME_OVERRIDES[iso2];
    }
    try {
        return regionNames?.of(iso2) ?? iso2;
    } catch {
        return iso2;
    }
}

/** All countries with their international dial codes, sorted by name. */
export const PHONE_COUNTRIES: PhoneCountry[] = getCountries()
    .map(iso2 => ({
        iso2,
        name: countryName(iso2),
        dial: getCountryCallingCode(iso2),
        flag: toFlag(iso2)
    }))
    .sort((first, second) => first.name.localeCompare(second.name));

export function findPhoneCountry(iso2?: string | null): PhoneCountry {
    return PHONE_COUNTRIES.find(country => country.iso2 === iso2)
        ?? PHONE_COUNTRIES.find(country => country.iso2 === DEFAULT_PHONE_COUNTRY)
        ?? PHONE_COUNTRIES[0];
}

/**
 * Builds an E.164 value from a country and the digits the user typed,
 * dropping the national trunk prefix (leading 0) where applicable.
 */
export function toE164(country: PhoneCountry, nationalDigits: string): string {
    let digits = (nationalDigits ?? '').replace(/\D/g, '');
    if (!digits) {
        return '';
    }
    if (!NO_TRUNK_PREFIX.has(country.iso2)) {
        digits = digits.replace(/^0+/, '');
    }
    return digits ? `+${country.dial}${digits}` : '';
}

/**
 * Validates an E.164 (or national) phone number. Zimbabwe numbers are checked
 * against the Econet / NetOne / Telecel destination codes in addition to the
 * generic per-country rules.
 */
export function validatePhone(value: string, countryIso?: string): PhoneValidation {
    const raw = (value ?? '').trim();
    if (!raw) {
        return { valid: false, message: 'Phone number is required.' };
    }

    const selected = countryIso ? findPhoneCountry(countryIso) : undefined;
    const number = parsePhoneNumberFromString(raw, selected?.iso2 ?? DEFAULT_PHONE_COUNTRY);
    if (!number) {
        return { valid: false, message: 'Enter a valid phone number.' };
    }

    const iso2 = selected?.iso2 ?? number.country ?? DEFAULT_PHONE_COUNTRY;
    if (!number.isValid()) {
        if (iso2 === 'ZW') {
            return {
                valid: false,
                message: 'Enter a valid Zimbabwe number (Econet 77/78, NetOne 71/72, Telecel 73).'
            };
        }
        return { valid: false, message: `Enter a valid ${findPhoneCountry(iso2).name} phone number.` };
    }

    if (iso2 === 'ZW') {
        const national = number.nationalNumber;
        const operator = ZW_OPERATORS[national.slice(0, 2)];
        if (operator) {
            return { valid: true, message: '', operator };
        }
        if (/^2\d{8}$/.test(national)) {
            return { valid: true, message: '' };
        }
        return {
            valid: false,
            message: 'Unknown Zimbabwe prefix. Use Econet 77/78, NetOne 71/72 or Telecel 73.'
        };
    }

    return { valid: true, message: '' };
}

/** Splits a stored phone value into a country and its national digits. */
export function splitPhoneValue(
    value: string | null | undefined,
    fallbackIso: string = DEFAULT_PHONE_COUNTRY
): { iso2: string; nationalDigits: string } {
    const raw = (value ?? '').trim();
    if (!raw) {
        return { iso2: fallbackIso, nationalDigits: '' };
    }

    const number = parsePhoneNumberFromString(raw, fallbackIso);
    if (number && number.country) {
        const fallback = findPhoneCountry(fallbackIso);
        const sharesDialCode = number.number.startsWith(`+${fallback.dial}`)
            && number.country !== fallbackIso;
        return {
            iso2: sharesDialCode ? fallbackIso : number.country,
            nationalDigits: number.nationalNumber
        };
    }

    const digits = raw.replace(/\D/g, '');
    return {
        iso2: fallbackIso,
        nationalDigits: digits.replace(/^0+/, '')
    };
}
