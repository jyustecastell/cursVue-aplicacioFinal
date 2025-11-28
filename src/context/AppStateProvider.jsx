import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState
} from "react";

const AppStateContext = createContext(null);

const initialState = {
  usuaris: [],
  persones: []
};

const safeParse = (key) => {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const value = JSON.parse(window.localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch (err) {
    console.warn(`No es pot llegir ${key} de localStorage`, err);
    return [];
  }
};

const initState = () => ({
  usuaris: safeParse("usuaris"),
  persones: safeParse("persones")
});

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_USUARI": {
      const email = action.payload?.email?.toLowerCase();
      if (!email) return state;
      const exists = state.usuaris.some(
        (user) => user.email.toLowerCase() === email
      );
      if (exists) return state;
      return {
        ...state,
        usuaris: [...state.usuaris, { ...action.payload, email }]
      };
    }
    case "UPDATE_USUARI": {
      const email = action.payload?.email?.toLowerCase();
      if (!email) return state;
      const updated = state.usuaris.map((user) =>
        user.email.toLowerCase() === email
          ? { ...user, ...action.payload, email }
          : user
      );
      return { ...state, usuaris: updated };
    }
    case "REMOVE_USUARI": {
      const email = action.payload?.toLowerCase();
      if (!email) return state;
      return {
        ...state,
        usuaris: state.usuaris.filter(
          (user) => user.email.toLowerCase() !== email
        )
      };
    }
    case "ADD_PERSONA": {
      const dni = action.payload?.dni?.trim();
      if (!dni) return state;
      const exists = state.persones.some(
        (persona) => persona.dni.toLowerCase() === dni.toLowerCase()
      );
      if (exists) return state;
      return {
        ...state,
        persones: [...state.persones, { ...action.payload, dni }]
      };
    }
    case "UPDATE_PERSONA": {
      const dni = action.payload?.dni?.trim();
      if (!dni) return state;
      const updated = state.persones.map((persona) =>
        persona.dni.toLowerCase() === dni.toLowerCase()
          ? { ...persona, ...action.payload, dni }
          : persona
      );
      return { ...state, persones: updated };
    }
    case "REMOVE_PERSONA": {
      const dni = action.payload?.trim();
      if (!dni) return state;
      return {
        ...state,
        persones: state.persones.filter(
          (persona) => persona.dni.toLowerCase() !== dni.toLowerCase()
        )
      };
    }
    default:
      return state;
  }
};

export const AppStateProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState, initState);
  const [authenticatedEmail, setAuthenticatedEmailState] = useState(() => {
    if (typeof window === "undefined") {
      return null;
    }
    return window.sessionStorage.getItem("email");
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("usuaris", JSON.stringify(state.usuaris));
    }
  }, [state.usuaris]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("persones", JSON.stringify(state.persones));
    }
  }, [state.persones]);

  const setAuthenticatedEmail = useCallback((email) => {
    setAuthenticatedEmailState(email);
    if (typeof window === "undefined") {
      return;
    }
    if (email) {
      window.sessionStorage.setItem("email", email);
    } else {
      window.sessionStorage.removeItem("email");
    }
  }, []);

  const clearAuthenticatedEmail = useCallback(() => {
    setAuthenticatedEmail(null);
  }, [setAuthenticatedEmail]);

  const addUsuari = useCallback(
    (usuari) => {
      dispatch({ type: "ADD_USUARI", payload: { ...usuari } });
    },
    [dispatch]
  );

  const updateUsuari = useCallback(
    (usuari) => {
      dispatch({ type: "UPDATE_USUARI", payload: { ...usuari } });
    },
    [dispatch]
  );

  const removeUsuari = useCallback(
    (email) => {
      dispatch({ type: "REMOVE_USUARI", payload: email });
    },
    [dispatch]
  );

  const addPersona = useCallback(
    (persona) => {
      dispatch({ type: "ADD_PERSONA", payload: { ...persona } });
    },
    [dispatch]
  );

  const updatePersona = useCallback(
    (persona) => {
      dispatch({ type: "UPDATE_PERSONA", payload: { ...persona } });
    },
    [dispatch]
  );

  const removePersona = useCallback(
    (dni) => {
      dispatch({ type: "REMOVE_PERSONA", payload: dni });
    },
    [dispatch]
  );

  const getUsuariByEmail = useCallback(
    (email) =>
      state.usuaris.find(
        (user) => user.email.toLowerCase() === email?.toLowerCase()
      ) || null,
    [state.usuaris]
  );

  const getPersonaByDni = useCallback(
    (dni) =>
      state.persones.find(
        (persona) => persona.dni.toLowerCase() === dni?.toLowerCase()
      ) || null,
    [state.persones]
  );

  const value = useMemo(
    () => ({
      usuaris: state.usuaris,
      persones: state.persones,
      authenticatedEmail,
      setAuthenticatedEmail,
      clearAuthenticatedEmail,
      addUsuari,
      updateUsuari,
      removeUsuari,
      addPersona,
      updatePersona,
      removePersona,
      getUsuariByEmail,
      getPersonaByDni
    }),
    [
      state.usuaris,
      state.persones,
      authenticatedEmail,
      setAuthenticatedEmail,
      clearAuthenticatedEmail,
      addUsuari,
      updateUsuari,
      removeUsuari,
      addPersona,
      updatePersona,
      removePersona,
      getUsuariByEmail,
      getPersonaByDni
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState s'ha d'utilitzar dins AppStateProvider");
  }
  return context;
};
