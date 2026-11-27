import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getUser } from "../../Services/userServices";

const ProtectedRoute = () => {
  const location = useLocation();

  return getUser() ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location.pathname }} />
  );
};

export default ProtectedRoute;
