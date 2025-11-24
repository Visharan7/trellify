import React from "react";

interface Props {
  text: string;
  onDelete: (text: string) => void;
}

const TaskCard = ({ text, onDelete }: Props) => {
  const drag = (e: React.DragEvent) => {
    e.dataTransfer.setData("text", text);
  };

  return (
    <div className="task" draggable onDragStart={drag}>
      <span>{text}</span>
      <button className="delete-btn" onClick={() => onDelete(text)}>✖</button>
    </div>
  );
};

export default TaskCard;
