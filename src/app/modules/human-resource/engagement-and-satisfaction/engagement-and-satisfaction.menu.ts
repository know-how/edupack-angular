import {NavItem} from "../../../core/layout/sidenav/nav-item/nav-item";

export const engagementAndSatisfactionMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // Standard icon for a module's main page
    route: '/human-resource/engagement-and-satisfaction',
  },
  {
    navCap: 'Configuration',
  },
  {
    displayName: 'Survey Sections', // Pluralized for consistency
    iconName: 'ballot', // Represents a ballot or form
    route: '/human-resource/engagement-and-satisfaction/survey-sections-management',
  },
  {
    displayName: 'Survey Answer Categories', // Pluralized for consistency
    iconName: 'category', // Represents organization or categorization
    route: '/human-resource/engagement-and-satisfaction/survey-answer-categories',
  },
  {
    displayName: 'Survey Question Bank', // Pluralized for consistency
    iconName: 'question_answer', // Represents a question or a conversation
    route: '/human-resource/engagement-and-satisfaction/survey-question-bank',
  },
  {
    navCap: 'Reports And Analytics',
  },
  {
    navCap: 'Navigate Back',
  },
  {
    displayName: 'Return to HR', // More descriptive text
    iconName: 'arrow_back', // The standard "back" icon
    route: '/human-resource',
  },
];
