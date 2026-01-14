import { useState, useEffect } from 'react';

function Ejercicio6() {
    const [segundos, setSegundos] = useState(0);
    const [minutos, setMinutos] = useState(0);
    const [horas, setHoras] = useState(0);
    const [corriendo, setCorriendo] = useState(false);

    const iniciar = () => {
        if (!corriendo) {
            setCorriendo(true);
        }
    };

    const pausar = () => {
        if (corriendo) {
            setCorriendo(false);
        }
    };

    const reiniciar = () => {
        setCorriendo(false);
        setHoras(0);
        setMinutos(0);
        setSegundos(0);
    };

    useEffect(() => {
        let intervalo;

        if (corriendo) {
            intervalo = setInterval(() => {
                setSegundos(prev => {
                    if (prev === 59) {
                        setMinutos(prevMin => {
                            if (prevMin === 59) {
                                setHoras(prevHoras => prevHoras + 1);
                                return 0;
                            }
                            return prevMin + 1;
                        });
                        return 0;
                    }
                    return prev + 1;
                });
            }, 1000);
        }

        return () => clearInterval(intervalo);
    }, [corriendo]);

    const formatoTiempo = (valor) => {
        return valor < 10 ? `0${valor}` : valor;
    };

    return (
        <div>
            <h2>Ejercicio 6: Temporizador con Inicio, Pausa y Reinicio</h2>
            <p>Tiempo: {formatoTiempo(horas)}:{formatoTiempo(minutos)}:{formatoTiempo(segundos)}</p>
            <button onClick={iniciar}>Iniciar</button>
            <button onClick={pausar}>Pausar</button>
            <button onClick={reiniciar}>Reiniciar</button>
        </div>
    );
}

export default Ejercicio6;