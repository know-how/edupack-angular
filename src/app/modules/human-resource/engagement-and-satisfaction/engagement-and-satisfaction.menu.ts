import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { SurveyManagementComponent } from "./survey-management/survey-management.component";
import { SurveyAnswerCategoryComponent } from "./survey-answer-category/survey-answer-category.component";
import { SurveyQuestionBankComponent } from "./survey-question-bank/survey-question-bank.component";
import { SurveySectionManagementComponent } from "./survey-section-management/survey-section-management.component";

export const engagementAndSatisfactionMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // Standard icon for a module's main page
    route: '/human-resource/engagement-and-satisfaction',
    component: SurveyManagementComponent
  },
  {
    navCap: 'Configuration',
  },
  {
    displayName: 'Survey Sections', // Pluralized for consistency
    iconName: 'ballot', // Represents a ballot or form
    route: '/human-resource/engagement-and-satisfaction/survey-sections-management',
    component: SurveySectionManagementComponent
  },
  {
    displayName: 'Survey Answer Categories', // Pluralized for consistency
    iconName: 'category', // Represents organization or categorization
    route: '/human-resource/engagement-and-satisfaction/survey-answer-categories',
    component: SurveyAnswerCategoryComponent
  },
  {
    displayName: 'Survey Question Bank', // Pluralized for consistency
    iconName: 'question_answer', // Represents a question or a conversation
    route: '/human-resource/engagement-and-satisfaction/survey-question-bank',
    component: SurveyQuestionBankComponent
  },
  {
    navCap: 'Reports And Analytics',
  },
];
