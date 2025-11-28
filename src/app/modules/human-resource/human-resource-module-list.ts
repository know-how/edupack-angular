import { ModuleList } from "../home/card-list/ModuleList";

export const hrModuleList: ModuleList[] = [

  // =======================================================
  // ==                Core HR Functions                  ==
  // =======================================================
  {
    displayName: 'Info Systems',
    iconName: 'badge', // Represents employee records and identification
    category: 'HumanResource', // Corrected category
    route: '/human-resource/hr',
  },
  {
    displayName: 'Leave',
    iconName: 'event_busy', // A calendar day marked as unavailable
    category: 'HumanResource', // Corrected category
    route: '/human-resource/leave',
  },
  {
    displayName: 'Payroll',
    iconName: 'receipt_long', // Perfect for payslips and financial records
    category: 'HumanResource', // Corrected category
    route: '/human-resource/payroll',
  },
  {
    displayName: 'Recruitment',
    iconName: 'person_search', // More direct icon for finding candidates
    category: 'HumanResource', // Corrected category
    route: '/human-resource/recruitment',
  },
  {
    displayName: 'Time attendance',
    iconName: 'punch_clock', // The most fitting icon for this function
    category: 'HumanResource', // Corrected category
    route: '/human-resource/time-attendance', // Recommended route change
  },

  // =======================================================
  // ==           Employee Support & Growth               ==
  // =======================================================
  {
    displayName: 'Asset Management',
    iconName: 'important_devices', // Represents company assets like laptops/phones
    category: 'HumanResource', // Corrected category
    route: '/human-resource/asset-management', // Recommended route change
  },
  {
    displayName: 'Employee Engagement',
    iconName: 'sentiment_satisfied', // Represents employee morale and satisfaction
    category: 'HumanResource', // Corrected category
    route: '/human-resource/engagement-and-satisfaction', // Recommended route change
  },
  {
    displayName: 'Healthy And Safety',
    iconName: 'health_and_safety', // The official icon for this, perfect
    category: 'HumanResource', // Corrected category
    route: '/human-resource/safety', // Recommended route change
  },
  {
    displayName: 'Performance Management',
    iconName: 'trending_up', // Represents growth and performance metrics
    category: 'HumanResource', // Corrected category
    route: '/human-resource/performance', // Recommended route change
  },
  {
    displayName: 'Training And Development',
    iconName: 'model_training', // Directly represents learning and development
    category: 'HumanResource', // Corrected category
    route: '/human-resource/training', // Recommended route change
  },

  // =======================================================
  // ==                Configuration                      ==
  // =======================================================
  {
    displayName: 'Human Resource Settings',
    iconName: 'tune', // A common and clear icon for settings/configuration
    category: 'HumanResource', // Corrected category
    route: '/human-resource/settings', // Recommended route change
  },
];
