import React, { useState } from 'react'

const Todo = () => {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task !== '') {
      setTasks([...tasks, { text: task, status: 'pending' }]);
      setTask('');
    }
  };

  const markCompleted = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].status = 'completed';
    setTasks(updatedTasks);
  };

  const markNotCompleted = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].status = 'not completed';
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h1 style={{ backgroundColor: "orange" }}>Todo list</h1>
      <form action="">
        <input
          type="text"
          value={task}
          onChange={e => setTask(e.target.value)}
        />&nbsp;
        <input type="button" onClick={addTask} value="ADD" />
        <ol>
          {tasks.map((element, index) => {
            return (
              <li
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "8px",
                  listStyle: "none"
                }}
              >
                {/* Serial number */}
                <span style={{ marginRight: "10px", fontWeight: "bold" }}>
                  {index + 1}.
                </span>

                {/* Task text */}
                <span
                  style={{
                    flex: 1,
                    color:
                      element.status === "completed"
                        ? "green"
                        : element.status === "not completed"
                        ? "red"
                        : "black",
                    textDecoration:
                      element.status === "completed" ? "line-through" : "none",
                  }}
                >
                  {element.text}
                </span>

                {/* Buttons with colors */}
                <div className="buttons">
                  <button
                    type="button"
                    onClick={() => markCompleted(index)}
                    style={{
                      backgroundColor: "green",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      cursor: "pointer",
                      marginRight: "5px"
                    }}
                  >
                    Completed
                  </button>
                  <button
                    type="button"
                    onClick={() => markNotCompleted(index)}
                    style={{
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    Not Completed
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      </form>
    </div>
  );
};

export default Todo;
