import React from "react";
import ColorSwitcher from "./ColorSwitcher";
import Counter from "./Counter";
import LoginStatus from "./LoginStatus";
import ClickCounterButton from "./ClickCounterButton";
import Timer from "./Timer";
import './App.css'

function App() {
  return (
    <div>
      <h1>React Components Demo</h1>
      <ColorSwitcher />
      <Counter />
      <LoginStatus />
      <ClickCounterButton />
      <Timer />
    </div>
  );
}

export default App;
