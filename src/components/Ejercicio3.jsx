import { useState } from "react";

function Ejercicio3() {

    const [items, setItems] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [nextId, setNextId] = useState(0);

    const handleAddItem = () => {
        if (inputValue.trim() !== "") {
            setItems([...items, { id: nextId, texto: inputValue }]);
            setNextId(nextId + 1);
            setInputValue("");
        }
    };

    const handleDeleteItem = (id) => {
        const nuevaLista = items.filter((item) => item.id !== id);
        setItems(nuevaLista);
    }

    return(
        <div>
            <h2>Ejercicio 3: Lista Dinámica</h2>

            <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} type="text" placeholder="Escribe un ítem" />
            <button onClick={handleAddItem}>Agregar</button>

            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <p>{item.texto}</p>
                            <button onClick={() => handleDeleteItem(item.id)}>Eliminar</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Ejercicio3;