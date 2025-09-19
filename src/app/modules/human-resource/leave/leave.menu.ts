import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const leaveMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // Standard icon for a module's main page
    route: '/human-resource/leave',
  },
  {
    displayName: 'Leave Requests',
    iconName: 'checklist_rtl', // Represents a list of requests needing action
    route: '/human-resource/leave/leave-request', // Corrected route for consistency
  },

  {
    displayName: 'Leave Calendar',
    iconName: 'event_busy', // Represents a list of requests needing action
    route: '/human-resource/leave/leave-calendar', // Corrected route for consistency
  },

  // Changed "Settings Test" to a more professional "Configuration"
  {
    navCap: 'Configuration',
  },
  {
    displayName: 'Leave Types', // Pluralized for consistency
    iconName: 'event_available', // Represents different types of available leave days
    route: '/human-resource/leave/leave-type',
  },
  {
    displayName: 'Attachment Types', // Shortened for clarity
    iconName: 'attachment', // The universal icon for attachments
    route: '/human-resource/leave/leave-attachment-type',
  },
  {
    displayName: 'Approval Stages', // Pluralized for consistency
    iconName: 'approval_delegation', // Perfectly represents a multi-stage approval process
    route: '/human-resource/leave/leave-approval-stages',
  },

  // --- This section provides a clear way to navigate back ---
  {
    navCap: 'Navigate Back',
  },
  {
    displayName: 'Return to HR', // More descriptive text
    iconName: 'arrow_back', // The standard "back" icon
    route: '/human-resource',
  },
];
