// App.jsx
import React, { useState, useCallback } from "react";
import "./App.css";

const Child = React.memo(({ onClick }) => {
  console.log("Child Component Rendered");
  return (
    <button className="child-btn" onClick={onClick}>
      Child Button
    </button>
  );
});

function App() {
  const [count, setCount] = useState(0);

  // useCallback prevents function recreation on every render
  const handleChildClick = useCallback(() => {
    alert("Child button clicked!");
  }, []);

  return (
    <div className="container">
      <h1>useCallback Example</h1>
      <h2>Count: {count}</h2>

      <button className="parent-btn" onClick={() => setCount(count + 1)}>
        Increment Count
      </button>

      <Child onClick={handleChildClick} />
    </div>
  );
}

export default App;

