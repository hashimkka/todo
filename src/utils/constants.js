export const TASK_STATUS = {
    TODO: 'todo',
    IN_PROGRESS: 'in-progress',
    COMPLETED: 'completed',
};

export const TASK_STATUS_LABELS = {
    [TASK_STATUS.TODO]: 'To Do',
    [TASK_STATUS.IN_PROGRESS]: 'In Progress',
    [TASK_STATUS.COMPLETED]: 'Completed',
};

export const TASK_STATUS_COLORS = {
    [TASK_STATUS.TODO]: 'bg-blue-500',
    [TASK_STATUS.IN_PROGRESS]: 'bg-warning',
    [TASK_STATUS.COMPLETED]: 'bg-success',
};
