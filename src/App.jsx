import { useState } from 'react';
import Ejercicio1 from './components/Ejercicio1';
import Ejercicio2 from './components/Ejercicio2';
import Ejercicio3 from './components/Ejercicio3';
import Ejercicio4 from './components/Ejercicio4';
import Ejercicio5 from './components/Ejercicio5';
import Ejercicio6 from './components/Ejercicio6';
import Ejercicio7 from './components/Ejercicio7';
import Ejercicio8 from './components/Ejercicio8';
import Ejercicio9 from './components/Ejercicio9';

function App() {
  const [ejercicioActivo, setEjercicioActivo] = useState(0);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
      <div>
        <h1>Entrega de Ejercicios - ReactJS</h1>

        <nav>
          <button onClick={() => setEjercicioActivo(0)}>Inicio</button>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li>
              <button onClick={() => setEjercicioActivo(1)}>1. Cambiador de Color</button>
            </li>
            <li>
              <button onClick={() => setEjercicioActivo(2)}>2. Contador de Clics</button>
            </li>
            <li>
              <button onClick={() => setEjercicioActivo(3)}>3. Lista Dinámica</button>
            </li>
            <li>
              <button onClick={() => setEjercicioActivo(4)}>4. Filtro de Búsqueda en Tiempo Real</button>
            </li>
            <li>
              <button onClick={() => setEjercicioActivo(5)}>5. Calculadora Sencilla</button>
            </li>
            <li>
              <button onClick={() => setEjercicioActivo(6)}>6. Temporizador con Inicio, Pausa y Reinicio</button>
            </li>
            <li>
              <button onClick={() => setEjercicioActivo(7)}>7. Generador de Contraseñas Aleatorias</button>
            </li>
            <li>
              <button onClick={() => setEjercicioActivo(8)}>8. Contador de Palabras y Carácteres</button>
            </li>
            <li>
              <button onClick={() => setEjercicioActivo(9)}>9. Lista de Tareas con LocalStorage</button>
            </li>
          </ul>
        </nav>
      </div>

      <div>
        <main>
          {ejercicioActivo === 0 && (
            <div>
              <h2>Bienvenido</h2>
              <p>Selecciona un ejercicio del menú para visualizarlo.</p>
            </div>
          )}

          {ejercicioActivo === 1 && <Ejercicio1 />}
          {ejercicioActivo === 2 && <Ejercicio2 />}
          {ejercicioActivo === 3 && <Ejercicio3 />}
          {ejercicioActivo === 4 && <Ejercicio4 />}
          {ejercicioActivo === 5 && <Ejercicio5 />}
          {ejercicioActivo === 6 && <Ejercicio6 />}
          {ejercicioActivo === 7 && <Ejercicio7 />}
          {ejercicioActivo === 8 && <Ejercicio8 />}
          {ejercicioActivo === 9 && <Ejercicio9 />}
        </main>
      </div>
    </div>
  );
}

export default App;