import React, { useState, useEffect } from "react";
import { getTasks, saveTasks } from "../utils/storage";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [users, setUsers] = useState([]);
  const [assigneeId, setAssigneeId] = useState("");

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const normalUsers = storedUsers.filter(u => u.role === "user");
    setUsers(normalUsers);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !assigneeId) return;

    const tasks = getTasks();

    const newTask = {
      id: Date.now(),
      title,
      description,
      assigneeId: Number(assigneeId),
      status: "Pending"
    };

    saveTasks([...tasks, newTask]);

    setTitle("");
    setDescription("");
    setAssigneeId("");
  };

  return (
    <div>
      <h3>Create Task</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br /><br />

        <select
          value={assigneeId}
          onChange={(e) => setAssigneeId(e.target.value)}
        >
          <option value="">Assign to user</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>
              {user.username}
            </option>
          ))}
        </select>
        <br /><br />

        <button type="submit">Add Task</button>
      </form>
    </div>
  );
};

export default TaskForm;
