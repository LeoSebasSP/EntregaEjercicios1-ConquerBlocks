import { useState } from "react";

function Ejercicio5() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [resultado, setResultado] = useState(0);

    const sumar = () => {
        if (num1 === "" || num2 === "") {
            setResultado("Error: Ambos números son requeridos");
            return;
        }
        setResultado(Number(num1) + Number(num2));
    };

    const restar = () => {
        if (num1 === "" || num2 === "") {
            setResultado("Error: Ambos números son requeridos");
            return;
        }
        setResultado(Number(num1) - Number(num2));
    };

    const multiplicar = () => {
        if (num1 === "" || num2 === "") {
            setResultado("Error: Ambos números son requeridos");
            return;
        }
        setResultado(Number(num1) * Number(num2));
    };

    const dividir = () => {
        if (num1 === "" || num2 === "") {
            setResultado("Error: Ambos números son requeridos");
            return;
        }
        if (Number(num2) !== 0) {
            setResultado(Number(num1) / Number(num2));
        } else {
            setResultado("Error: División por cero");
        }
    };

    return (
        <div>
            <h2>Ejercicio 5: Calculadora Sencilla</h2>

            <div style={{ marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} />
                <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} />
            </div>
            <button onClick={sumar}>Sumar</button>
            <button onClick={restar}>Restar</button>
            <button onClick={multiplicar}>Multiplicar</button>
            <button onClick={dividir}>Dividir</button>
            <p>Resultado: {resultado}</p>
        </div>
    )
}

export default Ejercicio5;