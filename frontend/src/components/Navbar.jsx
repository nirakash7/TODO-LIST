
import { CheckSquare, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="navbar">
            <div className="navbar-brand">
                <CheckSquare size={27} />
                <span>Taskly</span>
            </div>

            <div className="navbar-user">
                <div className="user-info">
                    <User size={18} />
                    <span>{user?.name}</span>
                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Navbar;
