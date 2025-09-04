import React from "react";

function App() {
  // Generate first 10 natural numbers
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>First 10 Natural Numbers</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {numbers.map((num) => (
          <li key={num} style={{ fontSize: "20px", margin: "5px 0" }}>
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;