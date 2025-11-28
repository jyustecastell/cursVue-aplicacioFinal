import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navigation from "./components/Navigation.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import { AppStateProvider } from "./context/AppStateProvider.jsx";
import Home from "./views/Home.jsx";
import Login from "./views/Login.jsx";
import Register from "./views/Register.jsx";
import Persones from "./views/Persones.jsx";
import Usuaris from "./views/Usuaris.jsx";

const App = () => {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <Navigation />
        <main className="container py-4">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<RequireAuth />}>
              <Route path="/home" element={<Home />} />
              <Route path="/usuaris" element={<Usuaris />} />
              <Route path="/persones" element={<Persones />} />
            </Route>
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AppStateProvider>
  );
};

export default App;
