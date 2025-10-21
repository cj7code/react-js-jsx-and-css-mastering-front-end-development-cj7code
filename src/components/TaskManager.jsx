import React, { useState } from "react";
import Button from "./Button";

/**
 * TaskManager component
 * Accepts tasks and setTasks from parent for dashboard stats
 */
const TaskManager = ({ tasks, setTasks }) => {
  const [newTask, setNewTask] = useState("");

  // Add a new task
  const handleAddTask = () => {
    if (!newTask.trim()) return;
    const task = { id: Date.now(), text: newTask, completed: false };
    setTasks([...tasks, task]); // update parent state
    setNewTask("");
  };

  // Toggle task completion
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Add task input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-1 p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          placeholder="Add a new task..."
        />
        <Button onClick={handleAddTask} variant="primary">
          Add Task
        </Button>
      </div>

      {/* Task list */}
      <ul className="space-y-2">
        {tasks.length === 0 && <p className="text-gray-500">No tasks found</p>}
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`p-2 rounded flex justify-between items-center border border-gray-300 dark:border-gray-600 ${
              task.completed ? "bg-green-100 dark:bg-green-700 line-through" : "bg-white dark:bg-gray-700"
            }`}
          >
            <span>{task.text}</span>
            <div className="flex gap-2">
              <Button size="sm" variant="success" onClick={() => toggleTask(task.id)}>
                {task.completed ? "Undo" : "Done"}
              </Button>
              <Button size="sm" variant="danger" onClick={() => deleteTask(task.id)}>
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;
