import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppState } from "../context/AppStateProvider.jsx";

const normalizeEmail = (value) => value.trim().toLowerCase();

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    authenticatedEmail,
    setAuthenticatedEmail,
    getUsuariByEmail
  } = useAppState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState([]);

  const targetRoute = useMemo(
    () => location.state?.from?.pathname || "/home",
    [location.state]
  );

  useEffect(() => {
    if (authenticatedEmail && getUsuariByEmail(authenticatedEmail)) {
      navigate(targetRoute, { replace: true });
    }
  }, [authenticatedEmail, getUsuariByEmail, navigate, targetRoute]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedEmail = normalizeEmail(email);
    const validationErrors = [];

    if (!trimmedEmail) {
      validationErrors.push("Cal introduir un email.");
    }
    if (!password) {
      validationErrors.push("Cal introduir una contrasenya.");
    }
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    const usuari = getUsuariByEmail(trimmedEmail);
    if (!usuari) {
      setErrors(["No existeix cap usuari amb aquest email."]);
      return;
    }

    if (usuari.password !== password) {
      setErrors(["Clau incorrecta."]);
      return;
    }

    setErrors([]);
    setAuthenticatedEmail(usuari.email);
    navigate(targetRoute, { replace: true });
  };

  return (
    <div>
      <h1 className="mb-4">Login</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="row mb-3">
          <label htmlFor="email" className="col-sm-2 col-form-label">
            Email
          </label>
          <div className="col-sm-6">
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="john@doe.com"
              className="form-control"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="password" className="col-sm-2 col-form-label">
            Password
          </label>
          <div className="col-sm-6">
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="*******"
              className="form-control"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-sm-12 text-center">
            <button type="submit" className="btn btn-primary">
              Enviar
            </button>
          </div>
        </div>
        {errors.length > 0 && (
          <div className="row">
            <div className="col-sm-12 text-center text-danger">
              {errors.map((error, index) => (
                <div key={`${error}-${index}`}>{error}</div>
              ))}
            </div>
          </div>
        )}
      </form>
      <div className="text-center mt-3">
        Encara no tens compte? <Link to="/register">Registra't</Link>
      </div>
    </div>
  );
};

export default Login;
