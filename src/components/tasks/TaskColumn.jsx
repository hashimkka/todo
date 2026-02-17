import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import EmptyState from '../ui/EmptyState';
import { TASK_STATUS_LABELS } from '../../utils/constants';
import { ListTodo } from 'lucide-react';

function TaskColumn({ status, tasks, onEdit, onDelete }) {
    const { setNodeRef } = useDroppable({ id: status });

    const columnColors = {
        todo: 'border-blue-500',
        'in-progress': 'border-warning',
        completed: 'border-success',
    };

    return (
        <div className="flex flex-col h-full">
            {/* Column Header */}
            <div className={`border-l-4 ${columnColors[status]} bg-dark-card rounded-lg p-4 mb-4`}>
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">{TASK_STATUS_LABELS[status]}</h2>
                    <span className="bg-dark-bg px-3 py-1 rounded-full text-sm font-medium text-gray-300">
                        {tasks.length}
                    </span>
                </div>
            </div>

            {/* Tasks List */}
            <div
                ref={setNodeRef}
                className="flex-1 bg-dark-card rounded-lg p-4 min-h-[400px] overflow-y-auto scrollbar-thin"
            >
                <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                    {tasks.length > 0 ? (
                        <div className="space-y-3">
                            {tasks.map((task) => (
                                <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            icon={ListTodo}
                            title="No tasks"
                            description={`No tasks in ${TASK_STATUS_LABELS[status].toLowerCase()}`}
                        />
                    )}
                </SortableContext>
            </div>
        </div>
    );
}

export default TaskColumn;
