import {
    useState,
    useEffect
} from 'react';

export function useTasks() {
    const [tasks, setTasks] = useState([]);

    // Load tasks from localStorage on initial page load
    useEffect(() => {
        try {
            const storedTasks = localStorage.getItem('tasks');
            if (storedTasks) {
                setTasks(JSON.parse(storedTasks));
            }
        } catch (error) {
            console.error('Error loading tasks from localStorage:', error);
            setTasks([]);
        }
    }, []);

    // Save tasks to localStorage whenever tasks change
    useEffect(() => {
        try {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        } catch (error) {
            console.error('Error saving tasks to localStorage:', error);
        }
    }, [tasks]);

    // Add a new task to the list
    const addTask = (newTask) => {
        setTasks((prevTasks) => [...prevTasks, newTask]);
    };

    // Toggle task done/not done
    const toggleTask = (taskId) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === taskId ? {
                    ...task,
                    done: !task.done
                } : task
            )
        );
    };

    // Delete a task
    const deleteTask = (taskId) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    };

    return {
        tasks,
        setTasks,
        addTask,
        toggleTask,
        deleteTask,
    };
}