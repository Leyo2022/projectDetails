import { ProjectMember } from './types';

export const GLOBAL_INTERNAL_MEMBERS: ProjectMember[] = [
  {
    id: 'm101',
    name: '张三',
    title: '高级工程师',
    category: '内部制作人员',
    joinDate: '2023-01-01',
    lastActive: '2026-05-01 10:00',
    invitationStatus: '已接受',
    department: '研发部',
    projectRoles: ['后端开发'],
    employeeId: 'EMP001',
    level: 'L3'
  },
  {
    id: 'm102',
    name: '李四',
    title: '产品经理',
    category: '内部制作人员',
    joinDate: '2023-02-01',
    lastActive: '2026-05-01 11:00',
    invitationStatus: '已接受',
    department: '产品部',
    projectRoles: ['需求分析'],
    employeeId: 'EMP002',
    level: 'L2'
  }
];

export const GLOBAL_EXTERNAL_MEMBERS: ProjectMember[] = [
    {
      id: 'm201',
      name: '外部供应商A',
      title: '特效师',
      category: '外部制作人员',
      unit: '特效工作室',
      joinDate: '2026-04-01',
      lastActive: '2026-05-01 10:00',
      invitationStatus: '已接受',
      accountStatus: '已开通'
    }
];
