// Module Menu Imports - Static imports for Vite compatibility
import { admissionMenu } from '../../../modules/admission/admission.menu';
import { billingMenu } from '../../../modules/billing/billing.menu';
import { curriculumMenu } from '../../../modules/curriculum/curriculum.menu';
import { examManagementMenu } from '../../../modules/exam-management/exam-management.menu';
import { fileManagementMenu } from '../../../modules/file-management/file-management.menu';
import { financialsMenu } from '../../../modules/financials/financials.menu';
import { fleetManagementMenu } from '../../../modules/fleet-management/fleet-management.menu';
import { hostelManagementMenu } from '../../../modules/hostel-management/hostel-management.menu';
import { systemSettingsMenu } from '../../../modules/system-admin/system-settings.menu';
import { hrModuleList } from '../../../modules/human-resource/human-resource-module-list';
import { parametersModuleList } from '../../../modules/parameters/parameter-module-list';
import { holidaysMenu } from '../../../modules/parameters/holiday/holiday.menu';
import { campusMenu } from '../../../modules/parameters/campus/campus.menu';
import { currencyMenu } from '../../../modules/parameters/currency/currency.menu';
import { countryMenu } from '../../../modules/parameters/country/country.menu';
import { paymentMethodMenu } from '../../../modules/parameters/payment-methods/payment-method.menu';
import { banksMenu } from '../../../modules/parameters/banks/banks.menu';
import { parametersMenu } from '../../../modules/parameters/parameters.menu';
import { procurementMenu } from '../../../modules/procurement/procurement.menu';


// Human Resource Sub-module menu imports
import { hrMenu } from '../../../modules/human-resource/hr/hr.menu';
import { leaveMenu } from '../../../modules/human-resource/leave/leave.menu';
import { timeAttendanceMenu } from '../../../modules/human-resource/time-attendance/time-attendance.menu';
import { payrollManagementMenu } from '../../../modules/human-resource/payroll/payroll-management.menu';
import { recruitmentMenu } from '../../../modules/human-resource/recruitment/recruitment.menu';
import { engagementAndSatisfactionMenu } from '../../../modules/human-resource/engagement-and-satisfaction/engagement-and-satisfaction.menu';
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
    'financial-management': {
        menu: financialsMenu,
        moduleList: []
    },
    'fleet': {
        menu: fleetManagementMenu,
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
        }
    },
    'parameters': {
        menu: [],
        moduleList: parametersModuleList,
        subModuleMenus: {
            '/parameters/campus': campusMenu,
            '/parameters/currency': currencyMenu,
            '/parameters/country': countryMenu,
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
    'system-settings': {
        menu: systemSettingsMenu,
        moduleList: []
    },
    // Add more modules here as you create their menu files
};

export function getModuleConfig(moduleName: string): ModuleConfig {
    return MODULE_CONFIGS[moduleName] || { menu: [], moduleList: [], subModuleMenus: {} };
}

export function getSubModuleMenu(parentModule: string, subModuleRoute: string): any[] {
    const config = MODULE_CONFIGS[parentModule];
    console.log('🔍 Getting sub-module menu for:', parentModule, subModuleRoute);
    console.log('📋 Available sub-module menus:', Object.keys(config?.subModuleMenus || {}));
    const menu = config?.subModuleMenus?.[subModuleRoute] || [];
    console.log('📋 Returned menu:', menu);
    return menu;
}
