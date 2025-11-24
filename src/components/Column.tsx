import React from "react";
import TaskCard from "./TaskCard";

interface Props {
  title: string;
  columnKey: "todo" | "doing" | "done";
  columns: {
    todo: string[];
    doing: string[];
    done: string[];
  };
  setColumns: React.Dispatch<React.SetStateAction<any>>;
}

const Column = ({ title, columnKey, columns, setColumns }: Props) => {
  const allowDrop = (e: React.DragEvent) => e.preventDefault();

  const drop = (e: React.DragEvent) => {
    const text = e.dataTransfer.getData("text");
    if (!text) return;

    const newCols = { ...columns };

    // remove task from wherever it existed
    Object.keys(newCols).forEach((key) => {
      newCols[key as "todo" | "doing" | "done"] = newCols[key as keyof typeof newCols].filter(
        (t: string) => t !== text
      );
    });

    // add task to dropped column
    newCols[columnKey].push(text);
    setColumns(newCols);
  };

  return (
    <div className="column" onDragOver={allowDrop} onDrop={drop}>
      <h2>{title}</h2>
      {columns[columnKey].map((task) => (
        <TaskCard key={task} text={task} onDelete={(t) => {
            const newCols = { ...columns };
            newCols[columnKey] = newCols[columnKey].filter(task => task !== t);
            setColumns(newCols);
        }} />

      ))}
    </div>
  );
};

export default Column;
