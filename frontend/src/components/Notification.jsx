
import { CheckCircle, AlertCircle, X } from "lucide-react";

const Notification = ({ notification, onClose }) => {
    if (!notification) return null;

    const isSuccess = notification.type === "success";

    return (
        <div className={`notification ${isSuccess ? "success" : "error"}`}>
            {isSuccess ? (
                <CheckCircle size={20} />
            ) : (
                <AlertCircle size={20} />
            )}

            <span>{notification.message}</span>

            <button onClick={onClose} aria-label="Close notification">
                <X size={18} />
            </button>
        </div>
    );
};

export default Notification;
