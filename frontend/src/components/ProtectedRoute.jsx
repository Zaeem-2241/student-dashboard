import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({children}) {

    const { userInfo} = useSelector((state) => state.auth);

    if(!userInfo) {
        return <Navigate to="/login" replace />
    }
    return children;
};