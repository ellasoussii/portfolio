import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import FormulaireAuth from "./components/FormulaireAuth";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

// Composants
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState(""); // stocke le nom de l'utilisateur

  return (
    <Router>
      {/* Navbar visible seulement si connecté */}
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        {/* Redirection par défaut */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Page Login */}
        <Route
          path="/login"
          element={
            <FormulaireAuth
              setIsLoggedIn={setIsLoggedIn}
              setUserName={setUserName}
            />
          }
        />

        {/* Page Accueil */}
        <Route
          path="/home"
          element={
            isLoggedIn ? <Home userName={userName} /> : <Navigate to="/login" replace />
          }
        />

        {/* Page Projets */}
        <Route
          path="/projects"
          element={isLoggedIn ? <Projects /> : <Navigate to="/login" replace />}
        />

        {/* Page Contact */}
        <Route
          path="/contact"
          element={isLoggedIn ? <Contact /> : <Navigate to="/login" replace />}
        />
      </Routes>

      {/* Footer visible sur toutes les pages */}
      <Footer />
    </Router>
  );
}

export default App;
