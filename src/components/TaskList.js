import React, { useEffect, useState } from "react";
import { getTasks } from "../utils/storage";
import DraggableTask from "./DraggableTask";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  return (
    <div>
      <h3>All Tasks</h3>

      {tasks.length === 0 && <p>No tasks created yet.</p>}

     {tasks.map(task => (
      <DraggableTask key={task.id} task={task} />
      ))}

    </div>
  );
};

export default TaskList;
