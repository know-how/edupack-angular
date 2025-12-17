// Module Menu Imports - Static imports for Vite compatibility
import { admissionMenu } from '../../../modules/admission/admission.menu';
import { hrModuleList } from '../../../modules/human-resource/human-resource-module-list';

// Human Resource Sub-module menu imports
import { hrMenu } from '../../../modules/human-resource/hr/hr.menu';
import { leaveMenu } from '../../../modules/human-resource/leave/leave.menu';
import { payrollManagementMenu } from '../../../modules/human-resource/payroll/payroll-management.menu';
import { recruitmentMenu } from '../../../modules/human-resource/recruitment/recruitment.menu';
import { engagementAndSatisfactionMenu } from '../../../modules/human-resource/engagement-and-satisfaction/engagement-and-satisfaction.menu';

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
    'human-resource': {
        menu: [],
        moduleList: hrModuleList,
        subModuleMenus: {
            '/human-resource/hr': hrMenu,
            '/human-resource/leave': leaveMenu,
            '/human-resource/payroll': payrollManagementMenu,
            '/human-resource/recruitment': recruitmentMenu,
            '/human-resource/engagement-and-satisfaction': engagementAndSatisfactionMenu,
        }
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
