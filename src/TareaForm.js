import React, { useState } from "react";

function TareaForm({ onAdd }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const maxLen = 100;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = texto.trim();
    if (!trimmed) {
      setError("La tarea no puede estar vacía.");
      return;
    }
    if (trimmed.length > maxLen) {
      setError(`Máximo ${maxLen} caracteres.`);
      return;
    }
    onAdd(trimmed);
    setTexto("");
    setError("");
  };

  return (
    <form className="tarea-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit">Agregar</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}

export default TareaForm;
