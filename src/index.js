import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

function App() {
  let [timeStamp, setTimeStamp] = useState(Date.now());
  const oneDay = 86400000;
  const getDateString = (ts) => new Date(ts).toDateString();
  let [steps, setSteps] = useState(1);
  let [counts, setCounts] = useState(0);

  function handleDecreseSteps() {
    setSteps((s) => s - 1);
  }
  function handleIncreaseSteps() {
    setSteps((s) => s + 1);
  }
  function handleDecreseCounts() {
    setCounts((c) => c - steps);
  }
  function handleIncreaseCounts() {
    setCounts((c) => c + steps);
  }
  let msg = "";
  if (counts == 0) msg = `Today is ${getDateString(Date.now())}`;
  if (counts > 0)
    msg = `${counts} day from Today is ${getDateString(Date.now())}`;
  if (counts < 0)
    msg = `${counts * -1} day ago was ${getDateString(Date.now())}`;
  return (
    <div className="container">
      <div className="counter">
        <button onClick={handleDecreseSteps}>-</button>
        <p>Steps: {steps}</p>
        <button onClick={handleIncreaseSteps}>+</button>
      </div>
      <div className="counter">
        <button onClick={handleDecreseCounts}>-</button>
        <p>Counts: {counts}</p>
        <button onClick={handleIncreaseCounts}>+</button>
      </div>
      <div>{msg}</div>
    </div>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
