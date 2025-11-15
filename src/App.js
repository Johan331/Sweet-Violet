import React, { useState } from 'react';
import historia from './historia.json';
import './App.css'; // Para estilos

function App() {
  const [capituloActual, setCapituloActual] = useState('cap1');
  const [escenaActual, setEscenaActual] = useState('inicio');

  const escena = historia.capitulos[capituloActual][escenaActual];

  const handleOpcion = (siguiente) => {
    if (siguiente.startsWith('cap')) {
      setCapituloActual(siguiente); // Ej: 'cap2'
      setEscenaActual('inicio');
    } else {
      setEscenaActual(siguiente);
    }
  };

  return (
    <div className="app">
      <h1>Sweet Violet</h1>
      <p>{escena.texto}</p>
      {escena.imagen && <img src={escena.imagen} alt="Escena" />}
      {escena.musica && <audio src={escena.musica} autoPlay loop />}
      <div>
        {escena.opciones.map((op, i) => (
          <button key={i} onClick={() => handleOpcion(op.siguiente)}>
            {op.texto}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;