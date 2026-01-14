import { useState } from 'react';

function Ejercicio1() {
    const [color, setColor] = useState('#ffffff');

    const generarColorAleatorio = () => {
        const nuevoColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
        setColor(nuevoColor);
    };

    return (
        <div style={{ backgroundColor: color, height: '100vh', textAlign: 'center' }}>
            <h2>Ejercicio 1: Cambiador de Color</h2>
            <button onClick={generarColorAleatorio}>Cambiar color</button>
        </div>
    );
}

export default Ejercicio1;