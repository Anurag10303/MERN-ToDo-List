import React, { useEffect, useState } from "react";
import axios from "axios";
import "../src/App.css";

const URL = "http://localhost:8000/api/task";

const FormFields = () => {
  const [Title, setTitle] = useState("");
  const [Complete, setComplete] = useState(false);
  const [priority, setPriority] = useState("medium");
  const [Date, setDate] = useState("");
  const [tasks, setTasks] = useState([]); // <-- ADD THIS

  const UploadData = async () => {
    try {
      const response = await axios.post(URL, {
        title: Title,
        completed: Complete,
        priority: priority,
        dueDate: Date,
      });
      const newTask = response.data.data;
      setTasks((prev) => [...prev, newTask]); // update UI instantly
    } catch (error) {
      console.log(error);
    }
  };

  const GetAllTasks = async () => {
    try {
      const response = await axios.get(URL);
      setTasks(response.data.data); // <-- STORE DATA
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    GetAllTasks();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    UploadData();
  };

  const DeleteTask = async (id) => {
    try {
      await axios.delete(`${URL}/${id}`);

      // Update UI after delete
      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const UpdateTask = async (id) => {
    try {
      await axios.put(`${URL}/${id}`);

      // Update UI after delete
      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="main-container">
      {/* FORM SECTION */}
      <div className="form-container">
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Add Title..."
            value={Title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={Complete}
              onChange={(e) => setComplete(e.target.checked)}
            />
            Completed
          </label>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <input
            type="date"
            value={Date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button type="submit">Submit</button>
        </form>
      </div>

      {/* TASKS CONTAINER */}
      <div className="tasks-container">
        <h2>All Tasks</h2>

        {tasks.length === 0 ? (
          <p>No tasks available</p>
        ) : (
          tasks.map((task) => (
            <div key={task._id} className="task-card">
              <h3>{task.title}</h3>
              <p>Status: {task.completed ? "Completed" : "Pending"}</p>
              <p>Priority: {task.priority}</p>
              <p>Due: {task.dueDate}</p>
              <button onClick={() => DeleteTask(task._id)}>Delete</button>
              <button onClick={()=> UpdateTask(task._id)}>Update</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FormFields;
