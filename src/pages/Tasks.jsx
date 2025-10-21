// src/pages/Tasks.jsx
import React, { useState, useEffect } from "react";
import TaskManager from "../components/TaskManager";

/**
 * Tasks page
 * Displays TaskManager and dashboard stats
 */
const Tasks = () => {
  const [tasks, setTasks] = useState([]); // Lifted state
  const [students, setStudents] = useState([]);

  // Fetch students for dashboard stats
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Failed to fetch students:", err));
  }, []);

  // Count stats dynamically
  const activeTasks = tasks.filter((t) => !t.completed).length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-8">
      {/* Dashboard stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="flex flex-col items-center p-4 bg-teal-500 rounded-lg text-white shadow-md">
          <p className="text-lg font-semibold">Total Students</p>
          <span className="text-3xl font-bold">{students.length}</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-yellow-500 rounded-lg text-white shadow-md">
          <p className="text-lg font-semibold">Active Tasks</p>
          <span className="text-3xl font-bold">{activeTasks}</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-green-500 rounded-lg text-white shadow-md">
          <p className="text-lg font-semibold">Completed Tasks</p>
          <span className="text-3xl font-bold">{completedTasks}</span>
        </div>
      </div>

      {/* Task Manager card */}
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 hover:shadow-gray-400/40 transition-shadow">
        {/* Pass tasks and setTasks as props */}
        <TaskManager tasks={tasks} setTasks={setTasks} />
      </div>
    </div>
  );
};

export default Tasks;
