/**
 * EduPack Design System — shared UI barrel.
 *
 * Every module should consume these components instead of hand-rolling
 * tables, forms, cards, empty states or dialogs. Components are Angular
 * standalone, so importing the class here is all a consumer needs.
 */

// Data
export * from './data-grid/data-grid.component';

// Search & filters
export * from './search-toolbar/search-toolbar.component';

// Forms
export * from './form-card/form-card.component';
export * from './form-section/form-section.component';
export * from './form-actions/form-actions.component';

// Dashboards & metrics
export * from './stats-card/stats-card.component';
export * from './dashboard-card/dashboard-card.component';

// Surfaces
export * from './empty-state/empty-state.component';
export * from './drawer/drawer.component';
export * from './context-menu/context-menu.component';

// Workflows
export * from './workflow-drawer/workflow-drawer.component';
