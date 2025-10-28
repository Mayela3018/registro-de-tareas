import React from "react";
import Tarea from "./Tarea";

function ListaTareas({ tareas, onDelete, onEdit, onToggleCompletada }) {
  if (tareas.length === 0) return <p>No hay tareas.</p>;

  return (
    <ul className="lista-tareas">
      {tareas.map((t) => (
        <Tarea
          key={t.id}
          tareaObj={t}
          onDelete={() => onDelete(t.id)}
          onEdit={(nuevoTexto) => onEdit(t.id, nuevoTexto)}
          completada={t.completada}
          onToggleCompletada={() => onToggleCompletada(t.id)}
        />
      ))}
    </ul>
  );
}

export default ListaTareas;
