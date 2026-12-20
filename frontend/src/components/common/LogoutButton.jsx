import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Button from "./Button";

function LogoutButton({
    className = "",
    children = "Logout",
}) {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        logout();

        navigate("/login", {
            replace: true,
        });
    };

    return (
        <Button
            variant="danger"
            onClick={handleLogout}
            className={className}
        >
            🚪 {children}
        </Button>
    );
}

export default LogoutButton;