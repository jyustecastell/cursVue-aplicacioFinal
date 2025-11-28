import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppState } from "../context/AppStateProvider.jsx";

const RequireAuth = () => {
  const location = useLocation();
  const { authenticatedEmail, getUsuariByEmail } = useAppState();
  const usuariAutenticat = authenticatedEmail
    ? getUsuariByEmail(authenticatedEmail)
    : null;

  if (!usuariAutenticat) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default RequireAuth;
