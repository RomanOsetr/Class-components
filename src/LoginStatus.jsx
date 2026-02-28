import React, { useState } from "react";
import "./LoginStatus.css";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="login-status">
      <h2>
        {isLoggedIn ? "Користувач увійшов" : "Гість"}
      </h2>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Змінити статус
      </button>
    </div>
  );
}

export default LoginStatus;
