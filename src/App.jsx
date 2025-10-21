import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetail from "./pages/StudentDetail";
import TaskManager from "./components/TaskManager";

/**
 * Main App component
 * Wraps the app in Router and provides page routes
 * Manages global tasks state for persistent counter
 */
function App() {
  // Global tasks state (persisted in localStorage)
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  // Global students state (fetched from API)
  const [students, setStudents] = useState([]);

  // Fetch students from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  // Persist tasks to localStorage on change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Compute task stats
  const totalTasks = tasks.length;
  const activeTasks = tasks.filter((t) => !t.completed).length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  return (
    <Router>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Dashboard stats: tasks + students */}
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Total students */}
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-4 flex flex-col items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Students</p>
            <span className="text-2xl font-bold text-gray-800 dark:text-gray-200">{students.length}</span>
          </div>
          
          {/* Total tasks */}
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-4 flex flex-col items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Tasks</p>
            <span className="text-2xl font-bold text-gray-800 dark:text-gray-200">{totalTasks}</span>
          </div>

          {/* Active tasks */}
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-4 flex flex-col items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Active Tasks</p>
            <span className="text-2xl font-bold text-gray-800 dark:text-gray-200">{activeTasks}</span>
          </div>

          {/* Completed tasks */}
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-4 flex flex-col items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Completed Tasks</p>
            <span className="text-2xl font-bold text-gray-800 dark:text-gray-200">{completedTasks}</span>
          </div>
        </div>

        {/* Main content */}
        <main className="flex-grow max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <Routes>
            {/* Home page */}
            <Route path="/" element={<Home />} />

            {/* Students page */}
            <Route path="/students" element={<Students />} />

            {/* Individual student detail */}
            <Route path="/student/:id" element={<StudentDetail />} />

            {/* Task Manager */}
            <Route path="/tasks" element={<TaskManager tasks={tasks} setTasks={setTasks} />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
