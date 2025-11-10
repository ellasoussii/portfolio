import React, { useState } from "react";
import "../styles/Contact.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    // Simulation d'envoi
    console.log("Message envoyé :", { name, email, message });
    setSuccess("Merci ! Votre message a été envoyé.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact-container">
      <h1>Contactez-moi</h1>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Nom</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows="5"
          required
        />

        <button type="submit">Envoyer</button>
        {success && <div className="success">{success}</div>}
      </form>
    </div>
  );
}

