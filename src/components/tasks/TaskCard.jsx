import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Edit2, Trash2, GripVertical } from 'lucide-react';
import { TASK_STATUS_COLORS } from '../../utils/constants';

function TaskCard({ task, onEdit, onDelete }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="bg-dark-bg border border-dark-border rounded-lg p-4 hover:border-primary-500 transition group"
        >
            <div className="flex items-start justify-between gap-3">
                {/* Drag Handle */}
                <button
                    {...attributes}
                    {...listeners}
                    className="text-gray-500 hover:text-gray-300 cursor-grab active:cursor-grabbing mt-1"
                >
                    <GripVertical className="w-5 h-5" />
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium mb-1 line-clamp-2">{task.title}</h3>
                    {task.description && (
                        <p className="text-gray-400 text-sm line-clamp-2 mb-2">{task.description}</p>
                    )}
                    <div className="flex items-center gap-2">
                        <span className={`${TASK_STATUS_COLORS[task.status]} w-2 h-2 rounded-full`} />
                        <span className="text-xs text-gray-500">ID: {task.id}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-1.5 text-gray-400 hover:text-primary-500 hover:bg-dark-hover rounded transition"
                        title="Edit task"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="p-1.5 text-gray-400 hover:text-danger hover:bg-dark-hover rounded transition"
                        title="Delete task"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;
