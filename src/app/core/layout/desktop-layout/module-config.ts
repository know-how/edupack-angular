// Module Menu Imports - Static imports for Vite compatibility
import { admissionMenu } from '../../../modules/admission/admission.menu';
import { eventManagementMenu } from '../../../modules/event-management/event-management.menu';
import { billingMenu } from '../../../modules/billing/billing.menu';
import { curriculumMenu } from '../../../modules/curriculum/curriculum.menu';
import { examManagementMenu } from '../../../modules/exam-management/exam-management.menu';
import { fileManagementMenu } from '../../../modules/file-management/file-management.menu';
import { fileMovementMenu } from '../../../modules/file-movement/file-movement.menu';
import { propertyManagementMenu } from '../../../modules/property-management/property-management.menu';
import { grcMenu } from '../../../modules/grc/grc.menu';
import { lecturerPortalMenu } from '../../../modules/lecturer-portal/lecturer-portal.menu';
import { projectManagementMenu } from '../../../modules/project-management/project-management.menu';
import { studentPortalMenu } from '../../../modules/student-portal/student-portal.menu';
import { financialsMenu } from '../../../modules/financials/financials.menu';
import { fleetManagementMenu } from '../../../modules/fleet-management/fleet-management.menu';
import { hostelManagementMenu } from '../../../modules/hostel-management/hostel-management.menu';
import { systemSettingsMenu } from '../../../modules/system-admin/system-settings.menu';
import { securityMenu } from '../../../modules/security/security.menu';
import { hrModuleList } from '../../../modules/human-resource/human-resource-module-list';
import { parametersModuleList } from '../../../modules/parameters/parameter-module-list';
import { holidaysMenu } from '../../../modules/parameters/holiday/holiday.menu';
import { campusMenu } from '../../../modules/parameters/campus/campus.menu';
import { currencyMenu } from '../../../modules/parameters/currency/currency.menu';
import { countryMenu } from '../../../modules/parameters/country/country.menu';
import { unitOfMeasurementMenu } from '../../../modules/parameters/units-of-measurement/unit-of-measurement.menu';
import { paymentMethodMenu } from '../../../modules/parameters/payment-methods/payment-method.menu';
import { banksMenu } from '../../../modules/parameters/banks/banks.menu';
import { parametersMenu } from '../../../modules/parameters/parameters.menu';
import { procurementMenu } from '../../../modules/procurement/procurement.menu';
import { receiptingMenu } from '../../../modules/receipting/receipting.menu';
import { feesMenu } from '../../../modules/fees-management/fees.menu';
import { fiscalizationMenu } from '../../../modules/fiscalization/fiscalization.menu';
import { inventoryMenu } from '../../../modules/inventory-management/inventory.menu';
import { assetManagementMenu as fixedAssetManagementMenu } from '../../../modules/asset-management/asset-management.menu';
import { paymentGatewayMenu } from '../../../modules/payment-gateway/payment-gateway.menu';
import { paymentPlanMenu } from '../../../modules/payment-plan/payment-plan.menu';
import { supplierMenu } from '../../../modules/supplier-portal/supplier.menu';
import { voucherMenu } from '../../../modules/voucher-management/voucher.menu';


// Human Resource Sub-module menu imports
import { hrMenu } from '../../../modules/human-resource/hr/hr.menu';
import { leaveMenu } from '../../../modules/human-resource/leave/leave.menu';
import { timeAttendanceMenu } from '../../../modules/human-resource/time-attendance/time-attendance.menu';
import { payrollManagementMenu } from '../../../modules/human-resource/payroll/payroll-management.menu';
import { recruitmentMenu } from '../../../modules/human-resource/recruitment/recruitment.menu';
import { engagementAndSatisfactionMenu } from '../../../modules/human-resource/engagement-and-satisfaction/engagement-and-satisfaction.menu';
import { assetManagementMenu } from '../../../modules/human-resource/asset-management/asset-management.menu';
import { instituteMenu } from '../../../modules/parameters/institute/institute.menu';

export interface ModuleConfig {
    menu?: any[];
    moduleList?: any[];
    subModuleMenus?: Record<string, any[]>; // For sub-module menus
}

// Module configuration mapping
export const MODULE_CONFIGS: Record<string, ModuleConfig> = {
    'admissions': {
        menu: admissionMenu,
        moduleList: []
    },
    'events': {
        menu: eventManagementMenu,
        moduleList: []
    },
    'billing': {
        menu: billingMenu,
        moduleList: []
    },
    'curriculum': {
        menu: curriculumMenu,
        moduleList: []
    },
    'exams': {
        menu: examManagementMenu,
        moduleList: []
    },
    'file-management': {
        menu: fileManagementMenu,
        moduleList: []
    },
    'file-movement': {
        menu: fileMovementMenu,
        moduleList: []
    },
    'property-management': {
        menu: propertyManagementMenu,
        moduleList: []
    },
    'grc': {
        menu: grcMenu,
        moduleList: []
    },
    'lecturers': {
        menu: lecturerPortalMenu,
        moduleList: []
    },
    'projects': {
        menu: projectManagementMenu,
        moduleList: []
    },
    'students': {
        menu: studentPortalMenu,
        moduleList: []
    },
    'financial-management': {
        menu: financialsMenu,
        moduleList: []
    },
    'fees': {
        menu: feesMenu,
        moduleList: []
    },
    'fiscalization': {
        menu: fiscalizationMenu,
        moduleList: []
    },
    'inventory': {
        menu: inventoryMenu,
        moduleList: []
    },
    'assets': {
        menu: fixedAssetManagementMenu,
        moduleList: []
    },
    'payment-gateway': {
        menu: paymentGatewayMenu,
        moduleList: []
    },
    'payment-plans': {
        menu: paymentPlanMenu,
        moduleList: []
    },
    'suppliers': {
        menu: supplierMenu,
        moduleList: []
    },
    'vouchers': {
        menu: voucherMenu,
        moduleList: []
    },
    'fleet': {
        menu: fleetManagementMenu,
        moduleList: []
    },
    'vehicle-logs': {
        menu: [
            {
                displayName: 'Vehicle Daily Logs',
                iconName: 'edit_note',
                route: '/fleet-management/daily-logs',
                componentLoader: () => import('../../../modules/fleet-management/daily-logs/daily-log-list.component').then(m => m.DailyLogListComponent)
            }
        ],
        moduleList: []
    },
    'vehicle-requests': {
        menu: [
            {
                displayName: 'Vehicle Requests',
                iconName: 'assignment',
                route: '/fleet-management/requests',
                componentLoader: () => import('../../../modules/fleet-management/requests/vehicle-request-list.component').then(m => m.VehicleRequestListComponent)
            }
        ],
        moduleList: []
    },
    'hostel-management': {
        menu: hostelManagementMenu,
        moduleList: []
    },
    'human-resource': {
        menu: [],
        moduleList: hrModuleList,
        subModuleMenus: {
            '/human-resource/hr': hrMenu,
            '/human-resource/leave': leaveMenu,
            '/human-resource/payroll': payrollManagementMenu,
            '/human-resource/recruitment': recruitmentMenu,
            '/human-resource/engagement-and-satisfaction': engagementAndSatisfactionMenu,
            '/human-resource/time-attendance': timeAttendanceMenu,
            '/human-resource/asset-management': assetManagementMenu,
        }
    },
    'parameters': {
        menu: [],
        moduleList: parametersModuleList,
        subModuleMenus: {
            '/parameters/campus': campusMenu,
            '/parameters/currency': currencyMenu,
            '/parameters/country': countryMenu,
            '/parameters/units-of-measurement': unitOfMeasurementMenu,
            '/parameters/payment-methods': paymentMethodMenu,
            '/parameters/banks': banksMenu,
            '/parameters/holidays': holidaysMenu,
            '/parameters/institute': instituteMenu, // Placeholder or add menu if exists
            '/parameters': parametersMenu
        }
    },
    'procurement': {
        menu: procurementMenu,
        moduleList: []
    },
    'receipts': {
        menu: receiptingMenu,
        moduleList: []
    },
    'security': {
        menu: securityMenu,
        moduleList: []
    },
    'system-settings': {
        menu: systemSettingsMenu,
        moduleList: []
    },
    'system-settings/ai': {
        menu: [
            {
                displayName: 'AI Settings',
                iconName: 'psychology',
                route: '/system-settings/ai',
                componentLoader: () => import('../../../modules/system-admin/ai-settings/ai-settings.component')
                    .then(module => module.AiSettingsComponent)
            },
            {
                displayName: 'AI Providers',
                iconName: 'hub',
                route: '/system-settings/ai/providers',
                componentLoader: () => import('../../../modules/system-admin/ai-providers/ai-providers.component')
                    .then(module => module.AiProvidersComponent)
            },
            {
                displayName: 'AI Model Catalog',
                iconName: 'view_list',
                route: '/system-settings/ai/models',
                componentLoader: () => import('../../../modules/system-admin/ai-models/ai-models.component')
                    .then(module => module.AiModelsComponent)
            }
        ],
        moduleList: []
    },
    // Add more modules here as you create their menu files
};

export function getModuleConfig(moduleName: string): ModuleConfig {
    return MODULE_CONFIGS[moduleName] || { menu: [], moduleList: [], subModuleMenus: {} };
}

/**
 * True when a module has a window configuration or an explicitly supported direct route.
 */
export function isModuleImplemented(route: string): boolean {
    const key = route.replace(/^\//, '');
    const config = MODULE_CONFIGS[key];
    if (!config) return false;
    return Boolean(
        (config.menu && config.menu.length > 0) ||
        (config.moduleList && config.moduleList.length > 0) ||
        (config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0)
    );
}

/**
 * Filters the full module list to only those that open a functional window.
 * Keeps the start menu / desktop icons honest: every visible icon navigates.
 */
export function filterImplementedModules(modules: any[]): any[] {
    return modules.filter(mod => isModuleImplemented(mod.route));
}

export function getSubModuleMenu(parentModule: string, subModuleRoute: string): any[] {
    const config = MODULE_CONFIGS[parentModule];
    console.log('ðŸ” Getting sub-module menu for:', parentModule, subModuleRoute);
    console.log('ðŸ“‹ Available sub-module menus:', Object.keys(config?.subModuleMenus || {}));
    const menu = config?.subModuleMenus?.[subModuleRoute] || [];
    console.log('ðŸ“‹ Returned menu:', menu);
    return menu;
}
