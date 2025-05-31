import {NavItem} from "../../../core/layout/sidenav/nav-item/nav-item";

export const leaveMenu: NavItem[] = [
    {
      navCap: 'Home',
    },
    {
      displayName: 'Dashboard',
      iconName: 'ti-home',
      route: '/human-resource/leave',
    },
    {
      displayName: 'Leave Requests',
      iconName: 'ti-stack-overflow',
      route: '/human-resource/leave-request',
    },
    {
      navCap: 'Settings Test',
    },
    {
      displayName: 'Leave Type',
      iconName: 'ti-stack-overflow',
      route: '/human-resource/leave/leave-type',
    },
  {
    displayName: 'Leave Attachment Type',
    iconName: 'ti-stack-overflow',
    route: '/human-resource/leave/leave-attachment-type',
  },
  {
    displayName: 'Leave Approval Stages',
    iconName: 'ti-stack-overflow',
    route: '/human-resource/leave/leave-approval-stages',
  },
]
