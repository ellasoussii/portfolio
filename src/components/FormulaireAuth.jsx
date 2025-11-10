import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/FormulaireAuth.css";

export default function FormulaireAuth({ setIsLoggedIn, setUserName }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    if (password.length < 4) {
      setError("Mot de passe trop court (min 4 caractères).");
      return;
    }

    setError("");

    // extraire le nom depuis l'email 
    const name = email.split("@")[0];
    setUserName(name);

    setIsLoggedIn(true);
    navigate("/home");
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Connexion</h2>

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <div className="error">{error}</div>}

        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}
