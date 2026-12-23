
import {
    CalendarDays,
    Check,
    Edit2,
    Trash2
} from "lucide-react";

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {

    const formattedDate = task.dueDate
        ? new Date(task.dueDate).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        })
        : "No due date";

    const isOverdue =
        task.dueDate &&
        new Date(task.dueDate) < new Date() &&
        !task.isCompleted;

    return (
        <div className={`task-card ${task.isCompleted ? "completed" : ""}`}>

            <div className="task-main">
                <button
                    className={`complete-btn ${task.isCompleted ? "checked" : ""}`}
                    onClick={() => onToggle(task)}
                    aria-label="Toggle task completion"
                    aria-pressed={task.isCompleted}
                >
                    {task.isCompleted && <Check size={15} />}
                </button>

                <div className="task-content">
                    <h3>{task.title}</h3>

                    <p>{task.description || "No description provided."}</p>

                    <div className={`task-date ${isOverdue ? "overdue" : ""}`}>
                        <CalendarDays size={15} />
                        <span>{formattedDate}</span>
                        {isOverdue && <span>Overdue</span>}
                    </div>
                </div>
            </div>

            <div className="task-actions">
                <button onClick={() => onEdit(task)} aria-label="Edit task">
                    <Edit2 size={17} />
                </button>

                <button
                    onClick={() => onDelete(task._id)}
                    aria-label="Delete task"
                    className="delete-action"
                >
                    <Trash2 size={17} />
                </button>
            </div>

        </div>
    );
};

export default TaskCard;
