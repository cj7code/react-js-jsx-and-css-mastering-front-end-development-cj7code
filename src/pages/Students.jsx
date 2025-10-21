import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

/**
 * Fetch and display nursing students from JSONPlaceholder
 * (Simulated for assignment)
 */
const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch students from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading students...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Nursing Students
      </h2>
      <ul className="space-y-3">
        {students.map((s) => (
          <li
            key={s.id}
            className="flex items-center justify-between p-4 border rounded-lg
            hover:bg-gray-50 dark:hover:bg-gray-700 
            border-gray-200 dark:border-gray-700 
            transition-all duration-200 shadow-sm"
          >
            <span className="text-gray-900 dark:text-gray-100 font-medium">
              {s.name}
            </span>
            <Button
              size="sm"
              variant="primary"
              onClick={() => navigate(`/student/${s.id}`)}
              className="bg-teal-600 hover:bg-teal-700 focus:ring-teal-500"
            >
              View
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Students;
