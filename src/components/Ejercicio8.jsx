import { useState } from "react";

function Ejercicio8() {
    const [texto, setTexto] = useState("");
    const [palabras, setPalabras] = useState(0);
    const [caracteres, setCaracteres] = useState(0);

    const contarTexto = (e) => {
        const nuevoTexto = e.target.value;
        setTexto(nuevoTexto);
        setPalabras(nuevoTexto.trim() ? nuevoTexto.trim().split(/\s+/).length : 0);
        // El conteo de caracteres no debe incluir espacios, ni salto de línea
        setCaracteres(nuevoTexto.replace(/\s/g, '').length);
    };

    return (
        <div>
            <h2>Ejercicio 8: Contador de Palabras y Carácteres</h2>
            <textarea
                value={texto}
                onChange={contarTexto}
                rows="10"
                cols="50"
                placeholder="Escribe o pega tu texto aquí..."
            ></textarea>
            <p>Número de palabras: {palabras}</p>
            <p>Número de carácteres: {caracteres}</p>
        </div>
    );
}

export default Ejercicio8;