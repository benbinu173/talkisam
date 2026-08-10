import { Navigate } from "react-router-dom";
import { getToken, getType } from "../auth";


export default function ProtectedRoute({ type, children }) {
  const token = getToken();
  const userType = getType();

  if (!token || userType !== type) {
    return <Navigate to={type === "admin" ? "/admin/login" : "/staff/login"} replace />;
  }

  return children;
}

