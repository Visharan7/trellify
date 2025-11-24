import React, { useState, useEffect } from "react";
import Column from "./Column";
import "./style.css";

const Board = () => {
  const [taskText, setTaskText] = useState("");

  const [columns, setColumns] = useState({
    todo: [] as string[],
    doing: [] as string[],
    done: [] as string[],
  });

  useEffect(() => {
    const saved = localStorage.getItem("task-board");
    if (saved) {
      setColumns(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (columns.todo.length === 0 && columns.doing.length === 0 && columns.done.length === 0) return; 
    localStorage.setItem("task-board", JSON.stringify(columns));
  }, [columns]);

  const addTask = () => {
    if (taskText.trim() === "") return;
    setColumns((prev) => ({
      ...prev,
      todo: [...prev.todo, taskText],
    }));
    setTaskText("");
  };

  return (
    <div className="board-container">
      <h1>Trellify🔥</h1>

      <div className="task-input">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Enter a task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="columns">
        <Column title="To Do" columnKey="todo" columns={columns} setColumns={setColumns} />
        <Column title="Doing" columnKey="doing" columns={columns} setColumns={setColumns} />
        <Column title="Done" columnKey="done" columns={columns} setColumns={setColumns} />
      </div>
    </div>
  );
};

export default Board;
