import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const engagementAndSatisfactionMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // Standard icon for a module's main page
    route: '/human-resource/engagement-and-satisfaction',
    componentLoader: () => import('./survey-management/survey-management.component').then(m => m.SurveyManagementComponent)
  },
  {
    navCap: 'Configuration',
  },
  {
    displayName: 'Survey Sections', // Pluralized for consistency
    iconName: 'ballot', // Represents a ballot or form
    route: '/human-resource/engagement-and-satisfaction/survey-sections-management',
    componentLoader: () => import('./survey-section-management/survey-section-management.component').then(m => m.SurveySectionManagementComponent)
  },
  {
    displayName: 'Survey Answer Categories', // Pluralized for consistency
    iconName: 'category', // Represents organization or categorization
    route: '/human-resource/engagement-and-satisfaction/survey-answer-categories',
    componentLoader: () => import('./survey-answer-category/survey-answer-category.component').then(m => m.SurveyAnswerCategoryComponent)
  },
  {
    displayName: 'Survey Question Bank', // Pluralized for consistency
    iconName: 'question_answer', // Represents a question or a conversation
    route: '/human-resource/engagement-and-satisfaction/survey-question-bank',
    componentLoader: () => import('./survey-question-bank/survey-question-bank.component').then(m => m.SurveyQuestionBankComponent)
  },
  {
    navCap: 'Reports And Analytics',
  },
];
