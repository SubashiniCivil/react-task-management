import { useDrag } from "react-dnd";

const DraggableTask = ({ task }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: { id: task.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        opacity: isDragging ? 0.5 : 1,
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "4px",
        backgroundColor: "#fafafa",
        cursor: "move",
      }}
    >
      <p><strong>{task.title}</strong></p>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Assigned To (User ID): {task.assigneeId}</p>
    </div>
  );
};

export default DraggableTask;
