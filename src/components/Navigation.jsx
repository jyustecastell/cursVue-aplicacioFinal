import { NavLink, useNavigate } from "react-router-dom";
import { useAppState } from "../context/AppStateProvider.jsx";

const Navigation = () => {
  const navigate = useNavigate();
  const { authenticatedEmail, getUsuariByEmail, clearAuthenticatedEmail } =
    useAppState();
  const usuariAutenticat = authenticatedEmail
    ? getUsuariByEmail(authenticatedEmail)
    : null;

  const handleLogout = (event) => {
    event.preventDefault();
    clearAuthenticatedEmail();
    navigate("/login", { replace: true });
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="container py-3 text-center">
        {!usuariAutenticat && (
          <div>
            <NavLink to="/login" className="me-2">
              Login
            </NavLink>
            -
            <NavLink to="/register" className="ms-2">
              Register
            </NavLink>
          </div>
        )}
        {usuariAutenticat && (
          <div>
            <div className="mb-1">
              Usuari: {usuariAutenticat.email}
              <a href="#logout" className="ms-2" onClick={handleLogout}>
                Logout
              </a>
            </div>
            <div>
              <NavLink to="/home" className="me-2">
                Home
              </NavLink>
              -
              <NavLink to="/usuaris" className="mx-2">
                Manteniment d'usuaris
              </NavLink>
              -
              <NavLink to="/persones" className="ms-2">
                Manteniment de persones
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navigation;
