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
