import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {

  const luces = ['🔴', '🟡', '🟢'];
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    const contador = setTimeout(() => {
      setColorIndex((colorIndex + 1) % luces.length);
    }, 1500);
    return () => clearTimeout(contador);
  }, [colorIndex]);

  return (
    <>
      <h1>Crazy Traffic light</h1>
      <div className="semaforo-container">
        <div className="semaforo"></div>

        <div
          className="luz"
          style={{ fontSize: '100px', textAlign: 'center', marginTop: '50px' }}
        >
          {luces[colorIndex]}
        </div>
      </div>
    </>
  );
}

export default App;
