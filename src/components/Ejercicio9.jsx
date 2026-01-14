import { useState } from 'react';

function Ejercicio9() {
    const [tareas, setTareas] = useState(() => {
        const tareasGuardadas = localStorage.getItem('tareas');
        return tareasGuardadas ? JSON.parse(tareasGuardadas) : [];
    });

    const [nuevaTarea, setNuevaTarea] = useState('');
    const [nextId, setNextId] = useState(tareas.length);

    const agregarTarea = () => {
        if (nuevaTarea.trim() !== '') {
            const nuevaLista = [...tareas, {id: nextId, texto: nuevaTarea.trim(), done: false}];
            setNextId(nextId + 1);
            setTareas(nuevaLista);
            localStorage.setItem('tareas', JSON.stringify(nuevaLista));
            setNuevaTarea('');
        }
    };

    const toggleTarea = (id) => {
        const nuevaLista = tareas.map(tarea => {
            if (tarea.id === id) {
                return {...tarea, done: !tarea.done};
            }
            return tarea;
        });
        setTareas(nuevaLista);
        localStorage.setItem('tareas', JSON.stringify(nuevaLista));
    };

    const elminarTareasHechas = () => {
        const nuevaLista = tareas.filter(tarea => !tarea.done);
        setTareas(nuevaLista);
        localStorage.setItem('tareas', JSON.stringify(nuevaLista));
    }

    return (
        <div>
            <h2>Ejercicio 9: Lista de Tareas con LocalStorage</h2>
            <input
                type="text"
                value={nuevaTarea}
                onChange={(e) => setNuevaTarea(e.target.value)}
                placeholder="Nueva tarea"
            />
            <button onClick={agregarTarea}>Agregar Tarea</button>

            <button onClick={elminarTareasHechas}>Eliminar todas las tareas hechas</button>
            <ul>
                {tareas.map((tarea) => (
                    <li key={tarea.id}>
                        <input type="checkbox" id={`tarea-${tarea.id}`} checked={tarea.done} onChange={() => toggleTarea(tarea.id)} />
                        {tarea.texto}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Ejercicio9;