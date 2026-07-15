import React, { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState("");

  const convert = () => {
    let rate = 1;

    if (from === "USD" && to === "INR") {
      rate = 83;
    } else if (from === "INR" && to === "USD") {
      rate = 1 / 83;
    }

    const convertedAmount = (amount * rate).toFixed(2);
    setResult(convertedAmount);
  };

  return (
    <div className="container">
      <h1>Currency Converter</h1>

      <label>From</label>
      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        <option value="USD">USD</option>
        <option value="INR">INR</option>
      </select>

      <label>To</label>
      <select value={to} onChange={(e) => setTo(e.target.value)}>
        <option value="INR">INR</option>
        <option value="USD">USD</option>
      </select>

      <label>Amount</label>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={convert}>Convert</button>

      <h2>Result: {result}</h2>
    </div>
  );
}

export default App;
