import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { ROLES } from "@/constants/roles";

function ProtectedRoute({ children, allowedRoles }) {

    const { user } = useAuth();

    // User not logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // User logged in but wrong role
    if (
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;