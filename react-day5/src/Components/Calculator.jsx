import "./Calculator.css";
import { useState } from "react";

const Calculator = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [opr, setOpr] = useState("Select Any Operator");
  const [answer, setAnswer] = useState("null");

  const changeHandler1 = (e) => setNum1(e.target.value);
  const changeHandler2 = (e) => setOpr(e.target.value);
  const changeHandler3 = (e) => setNum2(e.target.value);

  function calculate(){
    let res;
    let n1 = Number(num1);
    let n2 = Number(num2);

    switch(opr){
      case"+": res = n1 + n2; break;
      case"-": res = n1 - n2; break;
      case"*": res = n1 * n2; break;
      case"/": n2===0 ? alert("not divisible by zero"):(res = n1 / n2); break;
      case"%": n2===0 ? alert("not divisible by zero"):(res = n1 % n2); 
      default: alert("select valid operator and values");

    }
    setAnswer(`Answer is ${res}`)
  }
  return (
    <div className="cal">
      <h1>Calculator</h1>

      <input
        type="number"
        placeholder="Enter a First Number"
        value={num1}
        onChange={changeHandler1}
      />
      <br />
      <br />

      <select value={opr} onChange={changeHandler2}>
        <option value="operator">Select Any Operator</option>
        <option value="+">Add</option>
        <option value="-">Subtract</option>
        <option value="*">Multiply</option>
        <option value="/">Divide</option>
        <option value="%">Modular</option>
      </select>
      <br />
      <br />

      <input
        type="number"
        placeholder="Enter a Second number"
        value={num2}
        onChange={changeHandler3}
      />
      <br />
      <br />
      <button onClick={calculate}>Calculate</button>
      <p>{answer}</p>
    </div>
  );
};

export default Calculator;
