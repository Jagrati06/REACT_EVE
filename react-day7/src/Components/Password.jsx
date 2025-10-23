import "./Password.css";
import { useState } from "react";
function Password() {
  const [val, setVal] = useState("");
  const [showPass, setShowPass] = useState(false);

  const passwordToggle = () => {
    if(val !==""){
        setShowPass(!showPass);
    }
   };

  return (
    <div className="password">
      <input
        type={showPass ? "text" : "password"}
        placeholder="Enter your password"
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      <br />
      <button onClick={passwordToggle}>
        {showPass ? "Hide password" : "Show password"}
      </button>
    </div>
  );
}
export default Password;
