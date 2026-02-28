import React, { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 2)}>
        +2
      </button>
    </div>
  );
}

export default Counter;
