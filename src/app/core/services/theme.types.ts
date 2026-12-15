export type Theme = 'light' | 'dark';

export interface ThemeConfig {
    name: Theme;
    displayName: string;
    icon: string;
}

export const THEMES: Record<Theme, ThemeConfig> = {
    light: {
        name: 'light',
        displayName: 'Light Mode',
        icon: 'light_mode'
    },
    dark: {
        name: 'dark',
        displayName: 'Dark Mode',
        icon: 'dark_mode'
    }
};

export interface GlassPreferences {
    /** Backdrop blur in px (0-30). */
    blur: number;
    /** Surface opacity (0-1). */
    alpha: number;
    /** Backdrop saturation percentage (100-200). */
    saturation: number;
    /** Border opacity (0-1). */
    borderOpacity: number;
    /** Corner radius in px (0-32). */
    radius: number;
    /** CSS color or the sentinel "theme" to use the active surface colour. */
    tint: string;
}

export const DEFAULT_GLASS: GlassPreferences = {
    blur: 22,
    alpha: 0.62,
    saturation: 150,
    borderOpacity: 0.7,
    radius: 12,
    tint: 'theme'
};

export interface AccentOption {
    name: string;
    value: string;
}

/** HSL triplets copied from WorshipFlow's Appearance palette. */
export const ACCENT_OPTIONS: AccentOption[] = [
    { name: 'Purple', value: '239 84% 67%' },
    { name: 'Blue', value: '217 91% 60%' },
    { name: 'Green', value: '160 84% 39%' },
    { name: 'Orange', value: '25 95% 53%' },
    { name: 'Pink', value: '330 81% 60%' },
    { name: 'Teal', value: '174 72% 40%' }
];

export const DEFAULT_ACCENT = ACCENT_OPTIONS[0].value;
