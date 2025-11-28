import { useState } from "react";
import { useAppState } from "../context/AppStateProvider.jsx";

const emptyPersona = {
  nom: "",
  llinatge1: "",
  llinatge2: "",
  email: "",
  dni: "",
  sexe: "home"
};

const Persones = () => {
  const {
    persones,
    addPersona,
    updatePersona,
    removePersona,
    getPersonaByDni
  } = useAppState();
  const [selectedPersona, setSelectedPersona] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleSelect = (persona) => {
    setSelectedPersona({ ...persona });
    setIsNew(false);
    setErrors([]);
  };

  const startNew = () => {
    setSelectedPersona({ ...emptyPersona });
    setIsNew(true);
    setErrors([]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!selectedPersona) return;

    const validationErrors = [];
    const trimmedDni = (selectedPersona.dni || "").trim();

    ["nom", "llinatge1", "llinatge2", "email"].forEach((field) => {
      const value = (selectedPersona[field] || "").trim();
      if (!value) {
        validationErrors.push(`Cal introduir ${field}.`);
      }
    });

    if (!trimmedDni) {
      validationErrors.push("Cal introduir un DNI.");
    }

    if (isNew && getPersonaByDni(trimmedDni)) {
      validationErrors.push("Ja existeix una persona amb aquest DNI.");
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = { ...selectedPersona, dni: trimmedDni };

    if (isNew) {
      addPersona(payload);
      setIsNew(false);
    } else {
      updatePersona(payload);
    }

    setSelectedPersona(payload);
    setErrors([]);
  };

  const handleDelete = () => {
    if (!selectedPersona) return;
    removePersona(selectedPersona.dni);
    setSelectedPersona(null);
    setIsNew(false);
  };

  const renderInput = (id, label, field, type = "text", extraProps = {}) => (
    <div className="row mb-3" key={id}>
      <label htmlFor={id} className="col-sm-4 col-form-label">
        {label}
      </label>
      <div className="col-sm-6">
        <input
          id={id}
          type={type}
          className="form-control"
          required
          value={selectedPersona[field] || ""}
          onChange={(event) =>
            setSelectedPersona((prev) => ({ ...prev, [field]: event.target.value }))
          }
          {...extraProps}
        />
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="mb-4">Persones</h1>
      <ul className="list-unstyled">
        {persones.map((persona) => (
          <li key={persona.dni}>
            <a
              href="#persona"
              onClick={(event) => {
                event.preventDefault();
                handleSelect(persona);
              }}
            >
              {persona.nom} {persona.llinatge1} {persona.llinatge2}
            </a>
          </li>
        ))}
        <li>
          <a
            href="#nova-persona"
            onClick={(event) => {
              event.preventDefault();
              startNew();
            }}
          >
            Crea una nova persona
          </a>
        </li>
      </ul>

      {selectedPersona && (
        <form onSubmit={handleSubmit} className="mt-4">
          {renderInput("persona-nom", "Nom", "nom")}
          {renderInput("persona-llinatge1", "Llinatge 1", "llinatge1")}
          {renderInput("persona-llinatge2", "Llinatge 2", "llinatge2")}
          {renderInput("persona-email", "Email", "email", "email")}
          {renderInput("persona-dni", "DNI", "dni", "text", { disabled: !isNew })}
          <div className="row mb-3">
            <label className="col-sm-4 col-form-label">Sexe</label>
            <div className="col-sm-8 d-flex align-items-center gap-3">
              <div>
                <input
                  type="radio"
                  id="sexe-home"
                  name="sexe"
                  value="home"
                  className="form-check-input me-1"
                  checked={selectedPersona.sexe === "home"}
                  onChange={(event) =>
                    setSelectedPersona((prev) => ({ ...prev, sexe: event.target.value }))
                  }
                />
                <label htmlFor="sexe-home" className="form-check-label">
                  Home
                </label>
              </div>
              <div>
                <input
                  type="radio"
                  id="sexe-dona"
                  name="sexe"
                  value="dona"
                  className="form-check-input me-1"
                  checked={selectedPersona.sexe === "dona"}
                  onChange={(event) =>
                    setSelectedPersona((prev) => ({ ...prev, sexe: event.target.value }))
                  }
                />
                <label htmlFor="sexe-dona" className="form-check-label">
                  Dona
                </label>
              </div>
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

export default Persones;
