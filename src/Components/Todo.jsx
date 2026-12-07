import { useEffect, useState } from 'react';

export default function Todo() {

    // Task input controller
    const [task, setTask] = useState('');

    // Tasks list
    const [tasks, setTasks] = useState(() => {
        return JSON.parse(localStorage.getItem('tasks') || '[]');
    });

    // Filter state
    const [filter, setFilter] = useState('all');

    // Save tasks in LocalStorage (when tasks list changes)
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    // Add task function
    const addTask = (e) => {
        e.preventDefault();

        if (!task.trim()) return;
        // create new task object
        const newTask = {
            id: Date.now(),
            title: task.trim(),
            completed: false
        };
        // add task to tasks list
        setTasks([...tasks, newTask]);
        setTask('');
    };

    // Complete task : map() loops through all tasks and returns a new array
    const toggleTask = (id) => {
        setTasks(tasks.map((t) =>
            t.id === id
                ? { ...t, completed: !t.completed }
                : t
        ));
    };

    // Delete task
    const deleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    // Edit task with prompt
    const editTask = (t) => {
        const newTitle = prompt('Edit your task:', t.title);

        if (newTitle === null || !newTitle.trim()) return;

        setTasks(tasks.map((item) =>
            item.id === t.id
                ? { ...item, title: newTitle.trim() }
                : item
        ));
    };

    // Filter tasks
    const filteredTasks = tasks.filter((t) => {
        if (filter === 'active') return !t.completed;
        if (filter === 'completed') return t.completed;
        return true;  // if All selected
    });

    
    return (
        <div className="container mx-auto px-4 py-10 max-w-3xl">

            {/* Title */}
            <h1 className="text-4xl font-bold text-center mb-8">
                Todo List
            </h1>

            {/* Input and Button */}
            <form onSubmit={addTask} className="flex gap-3 mb-8">

                <input
                    type="text"
                    placeholder="Enter a new task..."
                    className="input input-bordered input-primary w-full"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />

                <button type="submit" className="btn btn-primary">
                    Add Task
                </button>

            </form>

            {/* Filters */}
            <div className="flex justify-center gap-2 mb-6">

                <button
                    className={`btn btn-sm ${filter === 'all' ? 'btn-info' : 'btn-outline'}`}
                    onClick={() => setFilter('all')}>
                    All
                </button>

                <button
                    className={`btn btn-sm ${filter === 'active' ? 'btn-info' : 'btn-outline'}`}
                    onClick={() => setFilter('active')}>
                    Active
                </button>

                <button
                    className={`btn btn-sm ${filter === 'completed' ? 'btn-info' : 'btn-outline'}`}
                    onClick={() => setFilter('completed')}>
                    Completed
                </button>

            </div>

            {/* Tasks */}
            <div className="space-y-3">

                {filteredTasks.length === 0 ? (

                    <p className="text-center text-base-content/60 py-8">
                        No tasks found. Add a new task!
                    </p>

                ) : (

                    filteredTasks.map((t) => (

                        <div key={t.id} className="card bg-base-200 shadow-md">

                            <div className="card-body flex-row items-center justify-between p-4">

                                {/* Checkbox and Task title */}
                                <div className="flex items-center gap-3 min-w-0">

                                    <input
                                        type="checkbox"
                                        className="checkbox checkbox-primary"
                                        checked={t.completed}
                                        onChange={() => toggleTask(t.id)}
                                    />

                                    <span className={`break-all ${
                                        t.completed
                                            ? 'line-through text-base-content/50'
                                            : 'font-medium'
                                    }`}>
                                        {t.title}
                                    </span>

                                </div>

                                {/* Edit and Delete */}
                                <div className="flex gap-2 shrink-0">

                                    <button
                                        className="btn btn-warning btn-sm"
                                        onClick={() => editTask(t)}>
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-error btn-sm text-white"
                                        onClick={() => deleteTask(t.id)}>
                                        Delete
                                    </button>

                                </div>

                            </div>
                        </div>

                    ))

                )}

            </div>

            {/* Tasks counter */}
            <div className="text-center mt-6 text-sm text-base-content/60">
                Total: {tasks.length} |
                Completed: {tasks.filter(t => t.completed).length} |
                Remaining: {tasks.filter(t => !t.completed).length}
            </div>

        </div>
    )
}
