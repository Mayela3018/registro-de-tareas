import React, { useState } from "react";

function Tarea({ tareaObj, onDelete, onEdit, completada, onToggleCompletada }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(tareaObj.texto);
  const maxLen = 100;
  const fecha = new Date(tareaObj.fecha);

  const handleSave = () => {
    const trimmed = editedText.trim();
    if (!trimmed) return;
    if (trimmed.length > maxLen) return;
    onEdit(trimmed);
    setIsEditing(false);
  };

  return (
    <li className={`tarea-item ${completada ? "completada" : ""}`}>
      <div className="left">
        <input type="checkbox" checked={completada} onChange={onToggleCompletada} />
        {isEditing ? (
          <>
            <input
              className="edit-input"
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              maxLength={maxLen}
            />
            <button onClick={handleSave}>Guardar</button>
            <button onClick={() => { setIsEditing(false); setEditedText(tareaObj.texto); }}>
              Cancelar
            </button>
          </>
        ) : (
          <>
            <span className="texto">{tareaObj.texto}</span>
            <div className="meta">Creada: {fecha.toLocaleString()}</div>
            <button onClick={onDelete}>Eliminar</button>
            <button onClick={() => setIsEditing(true)}>Editar</button>
          </>
        )}
      </div>
    </li>
  );
}

export default Tarea;
