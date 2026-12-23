
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const TaskForm = ({ task, onSave, onCancel, saving }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");

    useEffect(() => {
        setTitle(task?.title || "");
        setDescription(task?.description || "");
        setDueDate(
            task?.dueDate
                ? new Date(task.dueDate).toISOString().split("T")[0]
                : ""
        );
    }, [task]);

    const handleSubmit = (e) => {
        e.preventDefault();

        onSave({
            title: title.trim(),
            description: description.trim(),
            dueDate: dueDate || null
        });
    };

    return (
        <div className="modal-overlay">
            <div className="task-modal">

                <div className="modal-header">
                    <h2>{task ? "Edit Task" : "Create New Task"}</h2>

                    <button onClick={onCancel} aria-label="Close">
                        <X />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <label>Task title</label>
                    <input
                        type="text"
                        placeholder="What needs to be done?"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        maxLength={100}
                        required
                        autoFocus
                    />

                    <label>Description</label>
                    <textarea
                        placeholder="Add some details..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                    />

                    <label>Due date</label>
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-btn"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-btn"
                            disabled={saving || !title.trim()}
                        >
                            {saving
                                ? "Saving..."
                                : task
                                    ? "Save Changes"
                                    : "Create Task"}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
};

export default TaskForm;
