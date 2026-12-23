import { useEffect, useState } from "react";
import {
    CheckSquare,
    Plus,
    Trash2,
    Check,
    Circle,
    LogOut,
    ListTodo,
    Clock,
    CheckCircle2
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Dashboard = () => {
    const { user, logout } = useAuth();

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [adding, setAdding] = useState(false);

    // Fetch all tasks
    const fetchTasks = async () => {
        try {
            setError("");

            const response = await api.get("/tasks");

            const taskData = response.data.data || response.data.tasks || response.data;

            setTasks(Array.isArray(taskData) ? taskData : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not load your tasks. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Add a new task
    const handleAddTask = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            setAdding(true);
            setError("");

            const response = await api.post("/tasks", {
                title: title.trim(),
                description: description.trim()
            });

            const newTask = response.data.data || response.data.task || response.data;

            if (newTask && (newTask._id || newTask.id)) {
                setTasks((previousTasks) => [newTask, ...previousTasks]);
            } else {
                await fetchTasks();
            }

            setTitle("");
            setDescription("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not create your task."
            );
        } finally {
            setAdding(false);
        }
    };

    // Mark a task as completed or active
    const handleToggleTask = async (task) => {
        const taskId = task._id || task.id;
        const updatedStatus = !task.completed;

        try {
            await api.patch(`/tasks/${taskId}`, {
                completed: updatedStatus
            });

            setTasks((previousTasks) =>
                previousTasks.map((item) =>
                    (item._id || item.id) === taskId
                        ? { ...item, completed: updatedStatus }
                        : item
                )
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not update this task."
            );
        }
    };

    // Delete a task
    const handleDeleteTask = async (taskId) => {
        try {
            await api.delete(`/tasks/${taskId}`);

            setTasks((previousTasks) =>
                previousTasks.filter(
                    (task) => (task._id || task.id) !== taskId
                )
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not delete this task."
            );
        }
    };

    const handleLogout = () => {
        logout();
    };

    const completedTasks = tasks.filter((task) => task.completed);
    const activeTasks = tasks.filter((task) => !task.completed);

    const filteredTasks = tasks.filter((task) => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });

    return (
        <div className="dashboard-page">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <div className="brand-icon">
                        <CheckSquare size={24} />
                    </div>
                    <span>Taskly</span>
                </div>

                <div className="sidebar-section">
                    <p className="sidebar-label">WORKSPACE</p>

                    <div className="sidebar-link active">
                        <ListTodo size={19} />
                        <span>My Tasks</span>
                    </div>
                </div>

                <div className="sidebar-bottom">
                    <div className="user-profile">
                        <div className="user-avatar">
                            {(user?.name || "U").charAt(0).toUpperCase()}
                        </div>

                        <div className="user-details">
                            <strong>{user?.name || "User"}</strong>
                            <span>{user?.email || ""}</span>
                        </div>
                    </div>

                    <button className="logout-button" onClick={handleLogout}>
                        <LogOut size={18} />
                        <span>Log out</span>
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-date">{today}</p>
                        <h1>My Tasks</h1>
                        <p className="dashboard-subtitle">
                            Stay focused. Get things done.
                        </p>
                    </div>
                </header>

                <section className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon purple">
                            <ListTodo size={21} />
                        </div>
                        <div>
                            <p>Total Tasks</p>
                            <h2>{tasks.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <Clock size={21} />
                        </div>
                        <div>
                            <p>Pending</p>
                            <h2>{activeTasks.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">
                            <CheckCircle2 size={21} />
                        </div>
                        <div>
                            <p>Completed</p>
                            <h2>{completedTasks.length}</h2>
                        </div>
                    </div>
                </section>

                <section className="task-section">
                    <div className="section-heading">
                        <div>
                            <h2>Your tasks</h2>
                            <p>Manage everything you need to get done.</p>
                        </div>
                    </div>

                    <form className="add-task-form" onSubmit={handleAddTask}>
                        <div className="add-task-inputs">
                            <input
                                type="text"
                                placeholder="What needs to be done?"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />

                            <input
                                type="text"
                                placeholder="Add a description (optional)"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <button type="submit" disabled={adding || !title.trim()}>
                            <Plus size={19} />
                            {adding ? "Adding..." : "Add Task"}
                        </button>
                    </form>

                    {error && (
                        <div className="error-message dashboard-error">
                            {error}
                            <button onClick={() => setError("")}>Dismiss</button>
                        </div>
                    )}

                    <div className="task-toolbar">
                        <div className="filter-tabs">
                            <button
                                className={filter === "all" ? "selected" : ""}
                                onClick={() => setFilter("all")}
                            >
                                All
                                <span>{tasks.length}</span>
                            </button>

                            <button
                                className={filter === "active" ? "selected" : ""}
                                onClick={() => setFilter("active")}
                            >
                                Active
                                <span>{activeTasks.length}</span>
                            </button>

                            <button
                                className={filter === "completed" ? "selected" : ""}
                                onClick={() => setFilter("completed")}
                            >
                                Completed
                                <span>{completedTasks.length}</span>
                            </button>
                        </div>
                    </div>

                    <div className="task-list">
                        {loading ? (
                            <div className="empty-state">
                                Loading your tasks...
                            </div>
                        ) : filteredTasks.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">
                                    <CheckSquare size={30} />
                                </div>

                                <h3>
                                    {filter === "completed"
                                        ? "No completed tasks yet"
                                        : filter === "active"
                                        ? "You're all caught up!"
                                        : "No tasks yet"}
                                </h3>

                                <p>
                                    {filter === "all"
                                        ? "Add your first task above and start getting things done."
                                        : "Your tasks will appear here."}
                                </p>
                            </div>
                        ) : (
                            filteredTasks.map((task) => {
                                const taskId = task._id || task.id;

                                return (
                                    <div
                                        className={`task-card ${task.completed ? "completed" : ""}`}
                                        key={taskId}
                                    >
                                        <button
                                            className="task-check"
                                            onClick={() => handleToggleTask(task)}
                                            title="Toggle task status"
                                        >
                                            {task.completed
                                                ? <Check size={18} />
                                                : <Circle size={20} />}
                                        </button>

                                        <div className="task-content">
                                            <h3>{task.title}</h3>

                                            {task.description && (
                                                <p>{task.description}</p>
                                            )}
                                        </div>

                                        <span className={`task-status ${task.completed ? "done" : "pending"}`}>
                                            {task.completed ? "Completed" : "Pending"}
                                        </span>

                                        <button
                                            className="delete-task"
                                            onClick={() => handleDeleteTask(taskId)}
                                            title="Delete task"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
