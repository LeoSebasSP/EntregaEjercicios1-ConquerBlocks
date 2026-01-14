import { useState } from 'react';

function Ejercicio2() {
    const [contador, setContador] = useState(0);

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Ejercicio 2: Contador de Clics</h2>
            <button onClick={() => setContador(contador + 1)}>Clics: {contador}</button>
        </div>
    );
}

export default Ejercicio2;