import { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import useTaskStore from '../../store/taskStore';

function EditTaskModal({ isOpen, onClose, task }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const updateTask = useTaskStore((state) => state.updateTask);

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setDescription(task.description || '');
        }
    }, [task]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim() && task) {
            updateTask(task.id, { title, description });
            onClose();
        }
    };

    if (!task) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Edit Task">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    id="edit-task-title"
                    label="Task Title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter task title..."
                    required
                />

                <div>
                    <label htmlFor="edit-task-description" className="block text-sm font-medium text-gray-300 mb-2">
                        Description (Optional)
                    </label>
                    <textarea
                        id="edit-task-description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="block w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition resize-none"
                        rows="4"
                        placeholder="Enter task description..."
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <Button type="submit" variant="primary" className="flex-1">
                        Update Task
                    </Button>
                    <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                        Cancel
                    </Button>
                </div>
            </form>
        </Modal>
    );
}

export default EditTaskModal;
