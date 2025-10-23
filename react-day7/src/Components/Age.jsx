import { useState } from "react";
import "./Age.css";

function Age() {
  const [date, setDate] = useState("");
  const [age, setAge] = useState("");

  const AgeCalculate = () => {
    if (date !== "") {
      const birthDate = new Date(date);
      const today = new Date();

      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();

      // Adjust if birthday hasn't occurred yet this year
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }

      setAge(calculatedAge);
    }
  };

  return (
    <div className="age">
      <h1>Age Calculator</h1>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <br /><br />
      <button onClick={AgeCalculate}>Calculate Age</button>
      {age !== "" && <p>Your Age is <b>{age}</b> years</p>}
    </div>
  );
}

export default Age;
