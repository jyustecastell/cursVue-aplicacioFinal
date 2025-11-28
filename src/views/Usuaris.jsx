import { useState } from "react";
import { useAppState } from "../context/AppStateProvider.jsx";

const emptyUser = { email: "", password: "" };

const Usuaris = () => {
  const { usuaris, addUsuari, updateUsuari, removeUsuari, getUsuariByEmail } =
    useAppState();
  const [selectedUser, setSelectedUser] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleSelect = (usuari) => {
    setSelectedUser({ ...usuari });
    setIsNew(false);
    setErrors([]);
  };

  const startNew = () => {
    setSelectedUser({ ...emptyUser });
    setIsNew(true);
    setErrors([]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!selectedUser) return;

    const validationErrors = [];
    const trimmedEmail = selectedUser.email.trim().toLowerCase();

    if (!trimmedEmail) {
      validationErrors.push("Cal introduir un email.");
    }

    if (!selectedUser.password.trim()) {
      validationErrors.push("Cal introduir un password.");
    }

    if (isNew && getUsuariByEmail(trimmedEmail)) {
      validationErrors.push("Ja existeix un usuari amb aquest email.");
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = { ...selectedUser, email: trimmedEmail };

    if (isNew) {
      addUsuari(payload);
      setIsNew(false);
    } else {
      updateUsuari(payload);
    }

    setSelectedUser(payload);
    setErrors([]);
  };

  const handleDelete = () => {
    if (!selectedUser) return;
    removeUsuari(selectedUser.email);
    setSelectedUser(null);
    setIsNew(false);
  };

  return (
    <div>
      <h1 className="mb-4">Usuaris</h1>
      <ul className="list-unstyled">
        {usuaris.map((usuari) => (
          <li key={usuari.email}>
            <a
              href="#usuari"
              onClick={(event) => {
                event.preventDefault();
                handleSelect(usuari);
              }}
            >
              {usuari.email}
            </a>
          </li>
        ))}
        <li>
          <a
            href="#nou-usuari"
            onClick={(event) => {
              event.preventDefault();
              startNew();
            }}
          >
            Crea un nou usuari
          </a>
        </li>
      </ul>

      {selectedUser && (
        <form onSubmit={handleSubmit} className="mt-4">
          <div className="row mb-3">
            <label htmlFor="user-email" className="col-sm-2 col-form-label">
              Email
            </label>
            <div className="col-sm-6">
              <input
                id="user-email"
                type="email"
                className="form-control"
                required
                disabled={!isNew}
                value={selectedUser.email}
                onChange={(event) =>
                  setSelectedUser((prev) => ({ ...prev, email: event.target.value }))
                }
              />
            </div>
          </div>
          <div className="row mb-3">
            <label htmlFor="user-password" className="col-sm-2 col-form-label">
              Password
            </label>
            <div className="col-sm-6">
              <input
                id="user-password"
                type="text"
                className="form-control"
                required
                value={selectedUser.password}
                onChange={(event) =>
                  setSelectedUser((prev) => ({ ...prev, password: event.target.value }))
                }
              />
            </div>
          </div>
          <div className="row mb-3">
            <div className="col-sm-12 text-center">
              <button type="submit" className="btn btn-primary me-3">
                Desar
              </button>
              {!isNew && (
                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={handleDelete}
                >
                  Eliminar
                </button>
              )}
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
      )}
    </div>
  );
};

export default Usuaris;
