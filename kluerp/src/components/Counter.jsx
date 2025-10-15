import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <div>
        {/* Heading with background color */}
        <h2 style={{ 
          textAlign: "center", 
          backgroundColor: "lightblue", 
          padding: "10px", 
          borderRadius: "5px" 
        }}>
          Simple Count
        </h2>

        <table border="1" cellPadding="20" style={{ borderCollapse: "collapse", textAlign: "center", marginTop: "10px" }}>
          <tbody>
            <tr>
              <td colSpan="3">
                <h1>{count}</h1>
              </td>
            </tr>
            <tr>
              <td>
                <button
                  style={{ backgroundColor: "green", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px" }}
                  onClick={() => setCount(count + 1)}
                >
                  ADD
                </button>
              </td>
              <td>
                <button
                  style={{ backgroundColor: "red", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px" }}
                  onClick={() => setCount(count - 1)}
                >
                  SUB
                </button>
              </td>
              <td>
                <button
                  style={{ backgroundColor: "gray", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px" }}
                  onClick={() => setCount(0)}
                >
                  RESET
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Counter;
