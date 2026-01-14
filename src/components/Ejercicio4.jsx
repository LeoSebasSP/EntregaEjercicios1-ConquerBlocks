import { useState } from "react";

function Ejercicio4() {
    const listElements = ['Gato', 'Perro', 'Pájaro', 'Pez', 'Hamster'];

    const [searchTerm, setSearchTerm] = useState("");

    const filteredElements = listElements.filter(element =>
        element.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return(
        <div>
            <h2>Ejercicio 4: Filtro de Busqueda en Tiempo Real</h2>
            <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} type="text" placeholder="Buscar..." />
            <ul>
                {filteredElements.map((element) => (
                    <li>{element}</li>
                ))}
            </ul>
        </div>
    )
}

export default Ejercicio4;