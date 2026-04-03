
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };


  return (
    <div className="container">
        <div className="Header">
<h1>COUNTER  APPLICATION</h1>
        </div>
<div className="count">
<h2>{count}</h2>
</div>

      <div className="btn">
        {count === 0 && (
      <p className="message"> Minimum limit reached</p>
      )}<div>

      </div>
        <button className="inc" onClick={increment}>INCREMENT</button>
        <button className="dec" onClick={decrement}>DECREMENT</button>
        <button className="rest" onClick={reset}>RESET</button>
        
      </div>
    </div>
  );
}

export default Counter;