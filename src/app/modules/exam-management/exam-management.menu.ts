import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const examManagementMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/exam-management/dashboard',
  },
  {
    navCap: 'Exam Management',
  },
  {
    displayName: 'Exams',
    iconName: 'ti-clipboard',
    route: '/exam-management/exams',
  },
  {
    displayName: 'Questions',
    iconName: 'ti-help',
    route: '/exam-management/questions',
  },
  {
    displayName: 'Invigilation',
    iconName: 'ti-eye',
    route: '/exam-management/invigilation',
  },
  {
    displayName: 'Results',
    iconName: 'ti-star',
    route: '/exam-management/results',
  },
  {
    navCap: 'Board Management',
  },
  {
    displayName: 'Mark Submissions',
    iconName: 'ti-upload',
    route: '/exam-management/submissions',
  },
  {
    displayName: 'Moderation',
    iconName: 'ti-check',
    route: '/exam-management/moderation',
  },
  {
    displayName: 'Board Meetings',
    iconName: 'ti-users',
    route: '/exam-management/meetings',
  },
  {
    displayName: 'Decisions',
    iconName: 'ti-clipboard-check',
    route: '/exam-management/decisions',
  },
  {
    displayName: 'Misconduct Cases',
    iconName: 'ti-alert-triangle',
    route: '/exam-management/misconduct',
  },
  {
    displayName: 'Appeals',
    iconName: 'ti-message-circle',
    route: '/exam-management/appeals',
  },
]
