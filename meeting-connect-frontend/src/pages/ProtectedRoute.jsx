import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

    const token = localStorage.getItem("token");

    //  token  missing -> redirect to Login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    //  token exists -> allow access
    return children;
}

export default ProtectedRoute;