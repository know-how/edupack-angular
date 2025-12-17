import { Injectable, signal, effect } from '@angular/core';
import { Theme } from './theme.types';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    private readonly THEME_KEY = 'app-theme';
    private readonly DEFAULT_THEME: Theme = 'dark';

    // Signal for reactive theme state
    theme = signal<Theme>(this.loadTheme());

    constructor() {
        // Apply theme on initialization
        this.applyTheme(this.theme());

        // Watch for theme changes and apply them
        effect(() => {
            const currentTheme = this.theme();
            this.applyTheme(currentTheme);
            this.saveTheme(currentTheme);
        });
    }

    /**
     * Toggle between light and dark themes
     */
    toggleTheme(): void {
        const newTheme: Theme = this.theme() === 'dark' ? 'light' : 'dark';
        this.theme.set(newTheme);
    }

    /**
     * Set a specific theme
     */
    setTheme(theme: Theme): void {
        this.theme.set(theme);
    }

    /**
     * Get current theme
     */
    getTheme(): Theme {
        return this.theme();
    }

    /**
     * Apply theme by adding/removing class on document body
     */
    private applyTheme(theme: Theme): void {
        const body = document.body;

        // Remove all theme classes
        body.classList.remove('light-theme', 'dark-theme');

        // Add current theme class
        body.classList.add(`${theme}-theme`);

        console.log(`🎨 Theme applied: ${theme}`);
    }

    /**
     * Load theme from localStorage
     */
    private loadTheme(): Theme {
        try {
            const savedTheme = localStorage.getItem(this.THEME_KEY) as Theme;
            if (savedTheme === 'light' || savedTheme === 'dark') {
                return savedTheme;
            }
        } catch (error) {
            console.warn('Failed to load theme from localStorage:', error);
        }
        return this.DEFAULT_THEME;
    }

    /**
     * Save theme to localStorage
     */
    private saveTheme(theme: Theme): void {
        try {
            localStorage.setItem(this.THEME_KEY, theme);
        } catch (error) {
            console.warn('Failed to save theme to localStorage:', error);
        }
    }
}
