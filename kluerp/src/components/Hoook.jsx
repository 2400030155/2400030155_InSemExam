import React, { useState } from "react";

const Hoook = () => {
  const [emp, setEmp] = useState([
    { eid: 6620, ename: "sri", esal: 100000 },
    { eid: 6621, ename: "dhatri", esal: 95000 },
  ]);

  const [eid, setEid] = useState("");
  const [ename, setEname] = useState("");
  const [esal, setEsal] = useState("");

  // Add Employee at BOTTOM
  const addEmployee = () => {
    if (eid && ename && esal) {
      const newEmp = { eid: parseInt(eid), ename, esal: parseInt(esal) };
      setEmp([...emp, newEmp]); // add to end
      setEid("");
      setEname("");
      setEsal("");
    } else {
      alert("Please enter ID, Name and Salary!");
    }
  };

  // Delete last employee
  const deleteEmployee = () => {
    if (emp.length > 0) {
      setEmp(emp.slice(0, -1));
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        paddingTop: "30px",
      }}
    >
      <table border={1} cellPadding={10} cellSpacing={10}>
        <thead>
          <tr>
            <th>eid</th>
            <th>ename</th>
            <th>esal</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((e, index) => (
            <tr key={index}>
              <td>{e.eid}</td>
              <td>{e.ename}</td>
              <td>{e.esal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Inputs + Buttons BELOW table */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <input
          type="number"
          placeholder="Enter ID"
          value={eid}
          onChange={(e) => setEid(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Name"
          value={ename}
          onChange={(e) => setEname(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
        <input
          type="number"
          placeholder="Enter Salary"
          value={esal}
          onChange={(e) => setEsal(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <div style={{ marginTop: "15px" }}>
          <button onClick={addEmployee}>Add Employee</button>
          <button onClick={deleteEmployee} style={{ marginLeft: "10px" }}>
            Delete Employee
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hoook;
