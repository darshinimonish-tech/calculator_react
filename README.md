
# Ex04 Simple Calculator - React Project
## Date:14-03-2026
## Name :DARSHINI R 
## Reg No :212225040054

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM



app.jsx


```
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

```
app.css 

```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #141414, #292929, #111111);
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.calculator {
  width: 350px;
  background: #202020;
  padding: 28px;
  border-radius: 22px;
  border: 1px solid #c9a227;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6);
}

h2 {
  text-align: center;
  margin-bottom: 25px;
  color: #e5c76b;
  letter-spacing: 1px;
}

.display {
  width: 100%;
  height: 70px;
  border: 1px solid #a88932;
  outline: none;
  background: #111;
  color: #f5d778;
  border-radius: 12px;
  margin-bottom: 20px;
  padding: 15px;
  font-size: 26px;
  text-align: right;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

button {
  height: 58px;
  border: 1px solid #444;
  border-radius: 12px;
  font-size: 20px;
  font-weight: 600;
  cursor: pointer;
  color: #fff;
  background: #333;
  transition: 0.2s;
}

button:hover {
  background: #555;
  transform: translateY(-2px);
}

.operator {
  background: #765b1e;
  color: #ffe59a;
  border: none;
}

.clear {
  background: #a83232;
  color: white;
  border: none;
}

.equal {
  grid-column: span 4;
  background: linear-gradient(135deg, #c9a227, #f5d778);
  color: #171717;
  border: none;
  font-size: 24px;
}

.equal:hover {
  background: #ffe28a;
}

@media (max-width: 400px) {
  .calculator {
    width: 100%;
    padding: 18px;
  }
}

```

## OUTPUT
<img width="1423" height="886" alt="Screenshot 2026-12-07 193028" src="https://github.com/user-attachments/assets/efb877fe-eac7-4056-8f33-4e0b741abe06" />
<img width="1225" height="877" alt="Screenshot 2026-12-07 193041" src="https://github.com/user-attachments/assets/db30a300-f560-45b9-9308-c916af9c16f4" />




