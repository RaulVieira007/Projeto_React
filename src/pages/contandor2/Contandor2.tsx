import { useState } from "react";

function Contador2() {
  const [numero, setNumero] = useState(0);

  return (
    <div>
      <h2>Valor: {numero}</h2>
      <button onClick={() => setNumero(numero + 1)}>Somar +1</button>
      <button onClick={() => setNumero(numero - 1)}>Subtrair -1</button>
    </div>
  );
}

export default Contador2;
