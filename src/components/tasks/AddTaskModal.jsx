import { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import useTaskStore from '../../store/taskStore';

function AddTaskModal({ isOpen, onClose }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const addTask = useTaskStore((state) => state.addTask);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            addTask({ title, description });
            setTitle('');
            setDescription('');
            onClose();
        }
    };

    const handleClose = () => {
        setTitle('');
        setDescription('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Add New Task">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    id="task-title"
                    label="Task Title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter task title..."
                    required
                />

                <div>
                    <label htmlFor="task-description" className="block text-sm font-medium text-gray-300 mb-2">
                        Description (Optional)
                    </label>
                    <textarea
                        id="task-description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="block w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition resize-none"
                        rows="4"
                        placeholder="Enter task description..."
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <Button type="submit" variant="primary" className="flex-1">
                        Add Task
                    </Button>
                    <Button type="button" variant="secondary" onClick={handleClose} className="flex-1">
                        Cancel
                    </Button>
                </div>
            </form>
        </Modal>
    );
}

export default AddTaskModal;
