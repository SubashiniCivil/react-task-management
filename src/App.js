import React, { useEffect, useContext } from "react";
import { AuthProvider, AuthContext } from "./contexts/AuthContext";
import LoginForm from "./components/LoginForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import UserTaskList from "./components/UserTaskList";
import UserDropZone from "./components/UserDropZone";

import "./App.css"

const AppContent = () => {
  const { currentUser, role, logout } = useContext(AuthContext);

  return (
   <div  className="dashboard">

      {!currentUser && <LoginForm />}

      {currentUser && role === "admin" && (
        <div >
          <h2>Admin Dashboard</h2>
          <TaskForm />
          <TaskList />
          <div>
            <h3>Reassign Tasks</h3>
            {JSON.parse(localStorage.getItem("users"))
              .filter(user => user.role === "user")
              .map(user => (
                <UserDropZone key={user.id} user={user} />
              ))}
          </div>

         <button className="logout-btn" onClick={logout}>Logout</button>

        </div>
      )}

      {currentUser && role === "user" && (
          <div className="dashboard">
            <h2>User Dashboard</h2>
            <UserTaskList />
            <button className="logout-btn" onClick={logout}>Logout</button>
          </div>
        )}
    </div>
  );
};

function App() {
 useEffect(() => {
  const existingUsers = localStorage.getItem("users");

  if (!existingUsers) {
    const users = [
      { id: 1, username: "admin", password: "admin123", role: "admin" },
      { id: 2, username: "user1", password: "user123", role: "user" },
      { id: 3, username: "user2", password: "user123", role: "user" }
    ];
    localStorage.setItem("users", JSON.stringify(users));
  }

  const existingTasks = localStorage.getItem("tasks");
  if (!existingTasks) {
    localStorage.setItem("tasks", JSON.stringify([]));
  }
}, []);


  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

