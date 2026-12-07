import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("");
    } else if (value === "DEL") {
      setDisplay(display.slice(0, -1));
    } else if (value === "=") {
      try {
        if (!/^[0-9+\-*/.() ]+$/.test(display)) {
          setDisplay("Error");
          return;
        }

        const result = Function('"use strict"; return (' + display + ')')();
        setDisplay(
          Number.isFinite(result) ? String(result) : "Error"
        );
      } catch {
        setDisplay("Error");
      }
    } else {
      if (display === "Error") {
        setDisplay(value);
      } else {
        setDisplay(display + value);
      }
    }
  };

  const buttons = [
    "C", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", ".",
    "0", "00", "(", ")",
    "="
  ];

  return (
    <div className="container">
      <div className="calculator">
        <h2>Simple Calculator</h2>

        <input
          type="text"
          className="display"
          value={display}
          placeholder="0"
          readOnly
        />

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={
                btn === "C" ? "clear" :
                btn === "=" ? "equal" :
                ["+", "-", "*", "/", "DEL"].includes(btn)
                  ? "operator" : ""
              }
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;