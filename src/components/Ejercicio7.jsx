import { useState } from "react";

function Ejercicio7() {

    const [longitud, setLongitud] = useState(4);
    const [password, setPassword] = useState("");

    const generatePassword = () => {
        if (!longitud || longitud < 4) {
            setPassword("ERROR: La longitud mínima es 4 caracteres.");
            return;
        }

        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-+";
        let newPassword = "";
        for (let i = 0; i < longitud; i++) {
            newPassword += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        setPassword(newPassword);
    };

    return(
        <div>
            <h2>Ejercicio 7: Generador de Contraseñas Aleatorias</h2>

            <input type="number" value={longitud} onChange={(e) => setLongitud(parseInt(e.target.value))} />
            <button onClick={generatePassword}>Generar Contraseña</button>

            {password && (
                <div>
                    <h3>Contraseña Generada:</h3>
                    <p>{password}</p>
                </div>
            )}
        </div>
    )
}

export default Ejercicio7;