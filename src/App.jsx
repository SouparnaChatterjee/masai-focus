import React, { useRef, useState } from "react";

function App() {
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.style.backgroundColor = "#d4f7d4"; // light green
      setFocused(true);
    }
  };

  return (
    <div style={{ margin: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>useRef Focus Example</h2>
      <input
        ref={inputRef}
        type="text"
        placeholder="Click button to focus me"
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          outline: "none",
        }}
      />
      <br />
      <button
        onClick={handleFocus}
        style={{
          marginTop: "10px",
          padding: "8px 15px",
          border: "none",
          backgroundColor: "#4CAF50",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Focus Input
      </button>

      {focused && (
        <p style={{ marginTop: "10px", color: "#4CAF50", fontWeight: "bold" }}>
          Focused!
        </p>
      )}
    </div>
  );
}

export default App;
