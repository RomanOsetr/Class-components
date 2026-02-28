import React, { useState } from "react";
import "./ClickCounterButton.css";

function ClickCounterButton() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="click-button">
      <button onClick={() => setClicks(clicks + 1)}>
        Натиснуто {clicks} разів
      </button>
    </div>
  );
}

export default ClickCounterButton;
