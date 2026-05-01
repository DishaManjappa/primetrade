import React, { useState, useEffect } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [title, setTitle] = useState("");

  const fetchUser = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data.user);
      setPage("dashboard");
    } catch {
      setUser(null);
    }
  };

  const register = async () => {
    await API.post("/auth/register", form);
    alert("Registered successfully. Please login.");
    setPage("login");
  };

  const login = async () => {
    await API.post("/auth/login", {
      email: form.email,
      password: form.password,
    });
    fetchUser();
  };

  const logout = async () => {
    await API.get("/auth/logout").catch(() => {});
    setUser(null);
    setPage("home");
  };

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data.tasks);
  };

  const createTask = async () => {
    if (!title) return;
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (user) fetchTasks();
  }, [user]);

  // 🟣 HOME PAGE
  if (page === "home") {
    return (
      <div className="container">
        <h1>Backend Assignment</h1>
        <button onClick={() => setPage("login")}>Login</button>
        <button onClick={() => setPage("register")}>Register</button>
      </div>
    );
  }

  // 🔵 REGISTER
  if (page === "register") {
    return (
      <div className="container">
        <h2>Register</h2>

        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button onClick={register}>Register</button>

        <p>
          Already have an account?{" "}
          <span onClick={() => setPage("login")}>Login</span>
        </p>
      </div>
    );
  }

  // 🟢 LOGIN
  if (page === "login") {
    return (
      <div className="container">
        <h2>Login</h2>

        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button onClick={login}>Login</button>

        <p>
          Don’t have an account?{" "}
          <span onClick={() => setPage("register")}>Register</span>
        </p>
      </div>
    );
  }

  // 🟡 DASHBOARD
  return (
    <div className="container">
      <h2>Task Manager</h2>
  
      {/* 👇 SHOW USER ROLE */}
      <p style={{ fontWeight: "bold" }}>
        Logged in as: {user.name} ({user.role})
      </p>
  
      {/* 👑 ADMIN MESSAGE */}
      {user.role === "admin" && (
        <p style={{ color: "green" }}>
          Admin Access: Viewing all users' tasks
        </p>
      )}
  
      <button className="logout" onClick={logout}>
        Logout
      </button>
  
      <div className="task-input">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={createTask}>Add</button>
      </div>
  
      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
            <span>
              {t.title}
              {/* 👇 SHOW OWNER ONLY FOR ADMIN */}
              {user.role === "admin" && t.createdBy?.email && (
                <small style={{ marginLeft: "8px", color: "gray" }}>
                  ({t.createdBy.email})
                </small>
              )}
            </span>
  
            <button onClick={() => deleteTask(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;