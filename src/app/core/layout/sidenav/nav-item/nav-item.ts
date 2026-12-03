export interface NavItem {
    displayName?: string;
    disabled?: boolean;
    external?: boolean;
    twoLines?: boolean;
    chip?: boolean;
    iconName?: string;
    navCap?: string;
    chipContent?: string;
    chipClass?: string;
    subtext?: string;
    route?: string;
    children?: NavItem[];
    ddType?: string;
    /** Static component reference (eager). Prefer componentLoader for lazy loading. */
    component?: any;
    /** Lazily resolves the component for this nav item. */
    componentLoader?: () => Promise<any>;
}