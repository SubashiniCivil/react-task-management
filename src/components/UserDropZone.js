import { useDrop } from "react-dnd";
import { getTasks, saveTasks } from "../utils/storage";

const UserDropZone = ({ user }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "TASK",
    drop: (item) => {
      const tasks = getTasks();

      const updatedTasks = tasks.map(task =>
        task.id === item.id
          ? { ...task, assigneeId: user.id }
          : task
      );

      saveTasks(updatedTasks);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      style={{
        padding: "15px",
        marginBottom: "10px",
        border: "2px dashed #1976d2",
        backgroundColor: isOver ? "#e3f2fd" : "#fafafa",
        borderRadius: "6px",
        textAlign: "center",
      }}
    >
      Drop task here for <strong>{user.username}</strong>
    </div>
  );
};

export default UserDropZone;
