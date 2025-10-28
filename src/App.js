import React, { useState, useEffect } from "react";
import TareaForm from "./TareaForm";
import ListaTareas from "./ListaTareas";
import Filtros from "./Filtros";
import "./App.css";

function App() {
  const [tareas, setTareas] = useState(() => {
    const saved = localStorage.getItem("tareas_react");
    return saved ? JSON.parse(saved) : [];
  });
  const [filtro, setFiltro] = useState("Todas");
  const [ordenAsc, setOrdenAsc] = useState(true);

  useEffect(() => {
    localStorage.setItem("tareas_react", JSON.stringify(tareas));
  }, [tareas]);

  const agregarTarea = (texto) => {
    const nueva = {
      id: Date.now(),
      texto,
      fecha: new Date().toISOString(),
      completada: false,
    };
    setTareas((prev) => [nueva, ...prev]);
  };

  const eliminarTarea = (id) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, texto: nuevoTexto } : t))
    );
  };

  const toggleCompletada = (id) => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );
  };

  const filtrarTareas = (modo) => {
    setFiltro(modo);
  };

  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === "Pendientes") return !t.completada;
    if (filtro === "Completadas") return t.completada;
    return true;
  });

  const tareasOrdenadas = [...tareasFiltradas].sort((a, b) => {
    const fa = new Date(a.fecha).getTime();
    const fb = new Date(b.fecha).getTime();
    return ordenAsc ? fa - fb : fb - fa;
  });

  return (
    <div className="app-container">
      <h1>Mi Lista de Tareas</h1>
      <TareaForm onAdd={agregarTarea} />
      <div className="controls-row">
        <Filtros filtrarTareas={filtrarTareas} />
        <div className="orden">
          <button onClick={() => setOrdenAsc(true)}>Orden ↑</button>
          <button onClick={() => setOrdenAsc(false)}>Orden ↓</button>
        </div>
      </div>
      <ListaTareas
        tareas={tareasOrdenadas}
        onDelete={eliminarTarea}
        onEdit={editarTarea}
        onToggleCompletada={toggleCompletada}
      />
    </div>
  );
}

export default App;
