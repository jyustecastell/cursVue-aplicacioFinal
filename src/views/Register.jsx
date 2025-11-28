import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../context/AppStateProvider.jsx";

const normalizeEmail = (value) => value.trim().toLowerCase();

const Register = () => {
  const navigate = useNavigate();
  const { authenticatedEmail, getUsuariByEmail, addUsuari } = useAppState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordRepeat, setPasswordRepeat] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (authenticatedEmail && getUsuariByEmail(authenticatedEmail)) {
      navigate("/home", { replace: true });
    }
  }, [authenticatedEmail, getUsuariByEmail, navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(null);

    const trimmedEmail = normalizeEmail(email);

    if (!trimmedEmail) {
      setError("Cal introduir un email vàlid.");
      return;
    }

    if (password !== passwordRepeat) {
      setError("Els passwords no coincideixen.");
      return;
    }

    if (!password) {
      setError("Cal introduir un password.");
      return;
    }

    if (getUsuariByEmail(trimmedEmail)) {
      setError("Ja existeix un usuari amb aquest email.");
      return;
    }

    addUsuari({ email: trimmedEmail, password });
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <h1 className="mb-4">Registre</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="row mb-3">
          <label htmlFor="email" className="col-sm-2 col-form-label">
            Email
          </label>
          <div className="col-sm-6">
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="john@doe.com"
              required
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
              type="password"
              className="form-control"
              placeholder="*******"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="passwordRepeat" className="col-sm-2 col-form-label">
            Repeat password
          </label>
          <div className="col-sm-6">
            <input
              id="passwordRepeat"
              type="password"
              className="form-control"
              placeholder="*******"
              required
              value={passwordRepeat}
              onChange={(event) => setPasswordRepeat(event.target.value)}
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
        {error && (
          <div className="row">
            <div className="col-sm-12 text-center text-danger">{error}</div>
          </div>
        )}
      </form>
    </div>
  );
};

export default Register;
