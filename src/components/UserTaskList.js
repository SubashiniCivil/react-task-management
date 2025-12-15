import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getTasks, saveTasks } from "../utils/storage";

const UserTaskList = () => {
  const { currentUser } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const allTasks = getTasks();
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.username === currentUser);

    if (user) {
      const userTasks = allTasks.filter(
        task => task.assigneeId === user.id
      );
      setTasks(userTasks);
    }
  }, [currentUser]);

  const markCompleted = (taskId) => {
    const allTasks = getTasks();

    const updatedTasks = allTasks.map(task =>
      task.id === taskId
        ? { ...task, status: "Completed" }
        : task
    );

    saveTasks(updatedTasks);
    setTasks(updatedTasks.filter(task => task.assigneeId === tasks[0]?.assigneeId));
  };

  return (
    <div>
      <h3>My Tasks</h3>

      {tasks.length === 0 && <p>No tasks assigned.</p>}

      {tasks.map(task => (
        <div
          key={task.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "4px"
          }}
        >
          <p><strong>Title:</strong> {task.title}</p>
          <p><strong>Description:</strong> {task.description}</p>
          <p><strong>Status:</strong> {task.status}</p>

          {task.status !== "Completed" && (
            <button onClick={() => markCompleted(task.id)}>
              Mark as Completed
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default UserTaskList;
