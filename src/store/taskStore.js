import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useTaskStore = create(
    persist(
        (set, get) => ({
            tasks: [],
            loading: false,
            error: null,
            searchQuery: '',
            filterStatus: 'all',

            setTasks: (tasks) => set({ tasks }),

            setLoading: (loading) => set({ loading }),

            setError: (error) => set({ error }),

            setSearchQuery: (query) => set({ searchQuery: query }),

            setFilterStatus: (status) => set({ filterStatus: status }),

            addTask: (task) => {
                const newTask = {
                    id: Date.now(),
                    userId: 1,
                    title: task.title,
                    description: task.description || '',
                    completed: false,
                    status: 'todo', // todo, in-progress, completed
                    createdAt: new Date().toISOString(),
                };
                set((state) => ({ tasks: [newTask, ...state.tasks] }));
            },

            updateTask: (id, updates) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, ...updates } : task
                    ),
                }));
            },

            deleteTask: (id) => {
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),
                }));
            },

            toggleStatus: (id, newStatus) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? { ...task, status: newStatus, completed: newStatus === 'completed' }
                            : task
                    ),
                }));
            },

            fetchTasks: async () => {
                set({ loading: true, error: null });
                try {
                    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=20');
                    const data = await response.json();

                    // Transform API data to our format
                    const transformedTasks = data.map((task) => ({
                        id: task.id,
                        userId: task.userId,
                        title: task.title,
                        description: '',
                        completed: task.completed,
                        status: task.completed ? 'completed' : 'todo',
                        createdAt: new Date().toISOString(),
                    }));

                    // Add some tasks to "in-progress" status for demo
                    const tasksWithProgress = transformedTasks.map((task, index) => {
                        if (index % 5 === 0 && !task.completed) {
                            return { ...task, status: 'in-progress' };
                        }
                        return task;
                    });

                    set({ tasks: tasksWithProgress, loading: false });
                } catch (error) {
                    set({ error: error.message, loading: false });
                }
            },

            getFilteredTasks: () => {
                const { tasks, searchQuery, filterStatus } = get();

                let filtered = tasks;

                // Filter by search query
                if (searchQuery) {
                    filtered = filtered.filter((task) =>
                        task.title.toLowerCase().includes(searchQuery.toLowerCase())
                    );
                }

                // Filter by status
                if (filterStatus !== 'all') {
                    filtered = filtered.filter((task) => task.status === filterStatus);
                }

                return filtered;
            },
        }),
        {
            name: 'task-storage',
        }
    )
);

export default useTaskStore;
