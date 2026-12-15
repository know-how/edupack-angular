import { NavItem } from '../../core/layout/sidenav/nav-item/nav-item';

export const projectManagementMenu: NavItem[] = [
  { navCap: 'Projects' },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/projects',
    componentLoader: () => import('./project-dashboard.component').then(m => m.ProjectDashboardComponent)
  },
  {
    displayName: 'Projects',
    iconName: 'workspaces',
    route: '/projects/portfolio',
    componentLoader: () => import('./project-portfolio.component').then(m => m.ProjectPortfolioComponent)
  },
  {
    displayName: 'Tasks',
    iconName: 'task_alt',
    route: '/projects/tasks',
    componentLoader: () => import('./project-work-items.component').then(m => m.ProjectTaskListComponent)
  },
  {
    displayName: 'Milestones',
    iconName: 'flag',
    route: '/projects/milestones',
    componentLoader: () => import('./project-work-items.component').then(m => m.ProjectMilestoneListComponent)
  },
  {
    displayName: 'Risks',
    iconName: 'warning',
    route: '/projects/risks',
    componentLoader: () => import('./project-work-items.component').then(m => m.ProjectRiskListComponent)
  }
];
