import { useState } from "react";

function Calculadora() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [res, setRes] = useState(0);

  return (
    <div>
      <h2>Calculadora Simples</h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(Number(e.target.value))}
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(Number(e.target.value))}
      />

      <div>
        <button onClick={() => setRes(num1 + num2)}>Somar</button>
        <button onClick={() => setRes(num1 - num2)}>Subtrair</button>
      </div>

      <h3>Resultado: {res}</h3>
    </div>
  );
}

export default Calculadora;
