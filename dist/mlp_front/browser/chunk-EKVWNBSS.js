import {
  Injectable,
  effect,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";

// src/app/core/services/theme.service.ts
var _ThemeService = class _ThemeService {
  constructor() {
    this.THEME_KEY = "app-theme";
    this.DEFAULT_THEME = "dark";
    this.theme = signal(this.loadTheme(), ...ngDevMode ? [{ debugName: "theme" }] : []);
    this.applyTheme(this.theme());
    effect(() => {
      const currentTheme = this.theme();
      this.applyTheme(currentTheme);
      this.saveTheme(currentTheme);
    });
  }
  /**
   * Toggle between light and dark themes
   */
  toggleTheme() {
    const newTheme = this.theme() === "dark" ? "light" : "dark";
    this.theme.set(newTheme);
  }
  /**
   * Set a specific theme
   */
  setTheme(theme) {
    this.theme.set(theme);
  }
  /**
   * Get current theme
   */
  getTheme() {
    return this.theme();
  }
  /**
   * Apply theme by adding/removing class on document body
   */
  applyTheme(theme) {
    const body = document.body;
    body.classList.remove("light-theme", "dark-theme");
    body.classList.add(`${theme}-theme`);
    console.log(`\u{1F3A8} Theme applied: ${theme}`);
  }
  /**
   * Load theme from localStorage
   */
  loadTheme() {
    try {
      const savedTheme = localStorage.getItem(this.THEME_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        return savedTheme;
      }
    } catch (error) {
      console.warn("Failed to load theme from localStorage:", error);
    }
    return this.DEFAULT_THEME;
  }
  /**
   * Save theme to localStorage
   */
  saveTheme(theme) {
    try {
      localStorage.setItem(this.THEME_KEY, theme);
    } catch (error) {
      console.warn("Failed to save theme to localStorage:", error);
    }
  }
};
_ThemeService.\u0275fac = function ThemeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ThemeService)();
};
_ThemeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ThemeService, factory: _ThemeService.\u0275fac, providedIn: "root" });
var ThemeService = _ThemeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThemeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  ThemeService
};
//# sourceMappingURL=chunk-EKVWNBSS.js.map
