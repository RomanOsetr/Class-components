import React, { useState, useEffect } from "react";
import "./Timer.css";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="timer">
      <h2>Час: {seconds}</h2>
    </div>
  );
}

export default Timer;
