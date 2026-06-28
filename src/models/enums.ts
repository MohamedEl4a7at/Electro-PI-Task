export const USER_ROLE = ['admin', 'member'] as const;
export type UserRole = typeof USER_ROLE[number];

export const PROJECT_STATUS = ['active', 'archived', 'completed'] as const;
export type ProjectStatus = typeof PROJECT_STATUS[number];

export const TASK_STATUS = ['pending', 'inProgress', 'done'] as const;
export type TaskStatus = typeof TASK_STATUS[number];

export const TASK_PRIORITY = ['low', 'medium', 'high'] as const;
export type TaskPriority = typeof TASK_PRIORITY[number];
