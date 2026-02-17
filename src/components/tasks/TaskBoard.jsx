import { useState, useEffect } from 'react';
import { DndContext, DragOverlay, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { Plus, Search, Filter } from 'lucide-react';
import useTaskStore from '../../store/taskStore';
import useDebounce from '../../hooks/useDebounce';
import TaskColumn from './TaskColumn';
import AddTaskModal from './AddTaskModal';
import EditTaskModal from './EditTaskModal';
import LoadingSpinner from '../ui/LoadingSpinner';
import Button from '../common/Button';
import { TASK_STATUS } from '../../utils/constants';

function TaskBoard() {
    const {
        tasks,
        loading,
        error,
        searchQuery,
        filterStatus,
        setSearchQuery,
        setFilterStatus,
        fetchTasks,
        deleteTask,
        toggleStatus,
    } = useTaskStore();

    const [localSearchQuery, setLocalSearchQuery] = useState('');
    const debouncedSearch = useDebounce(localSearchQuery, 300);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [activeId, setActiveId] = useState(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    useEffect(() => {
        fetchTasks();
    }, []);

    useEffect(() => {
        setSearchQuery(debouncedSearch);
    }, [debouncedSearch, setSearchQuery]);

    const handleEdit = (task) => {
        setEditingTask(task);
        setIsEditModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            deleteTask(id);
        }
    };

    const handleDragStart = (event) => {
        setActiveId(event.active.id);
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (!over) {
            setActiveId(null);
            return;
        }

        const activeTask = tasks.find((t) => t.id === active.id);

        // Check if dropped on a column (status) or on another task
        let targetStatus = over.id;

        // If dropped on a task, find that task's status
        if (!Object.values(TASK_STATUS).includes(over.id)) {
            const overTask = tasks.find((t) => t.id === over.id);
            if (overTask) {
                targetStatus = overTask.status;
            }
        }

        // Update the task status if it changed
        if (activeTask && Object.values(TASK_STATUS).includes(targetStatus) && activeTask.status !== targetStatus) {
            toggleStatus(active.id, targetStatus);
        }

        setActiveId(null);
    };


    // Filter tasks
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterStatus === 'all' || task.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    const todoTasks = filteredTasks.filter((t) => t.status === TASK_STATUS.TODO);
    const inProgressTasks = filteredTasks.filter((t) => t.status === TASK_STATUS.IN_PROGRESS);
    const completedTasks = filteredTasks.filter((t) => t.status === TASK_STATUS.COMPLETED);

    if (loading) {
        return <LoadingSpinner size="lg" text="Loading tasks..." />;
    }

    if (error) {
        return (
            <div className="text-center p-8">
                <p className="text-danger text-lg">Error: {error}</p>
                <Button onClick={fetchTasks} variant="primary" className="mt-4">
                    Retry
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Task Board</h1>
                    <p className="text-gray-400 mt-1">Manage your tasks efficiently</p>
                </div>
                <Button onClick={() => setIsAddModalOpen(true)} variant="primary" className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add Task
                </Button>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={localSearchQuery}
                        onChange={(e) => setLocalSearchQuery(e.target.value)}
                        placeholder="Search tasks..."
                        className="w-full pl-10 pr-4 py-3 bg-dark-card border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                    />
                </div>

                {/* Filter */}
                <div className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="pl-10 pr-8 py-3 bg-dark-card border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition appearance-none cursor-pointer min-w-[180px]"
                    >
                        <option value="all">All Tasks</option>
                        <option value={TASK_STATUS.TODO}>To Do</option>
                        <option value={TASK_STATUS.IN_PROGRESS}>In Progress</option>
                        <option value={TASK_STATUS.COMPLETED}>Completed</option>
                    </select>
                </div>
            </div>

            {/* Task Columns */}
            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <TaskColumn
                        status={TASK_STATUS.TODO}
                        tasks={todoTasks}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                    <TaskColumn
                        status={TASK_STATUS.IN_PROGRESS}
                        tasks={inProgressTasks}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                    <TaskColumn
                        status={TASK_STATUS.COMPLETED}
                        tasks={completedTasks}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                </div>
            </DndContext>

            {/* Modals */}
            <AddTaskModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
            <EditTaskModal
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setEditingTask(null);
                }}
                task={editingTask}
            />
        </div>
    );
}

export default TaskBoard;
