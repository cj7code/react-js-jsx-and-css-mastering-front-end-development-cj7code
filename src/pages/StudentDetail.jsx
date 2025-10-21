import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../components/Button";

/**
 * Student detail page
 * Fetches and displays a single student's info
 */
const StudentDetail = () => {
  const { id } = useParams(); // Get student ID from URL
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    // Fetch student data from JSONPlaceholder API
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setStudent(data))
      .catch((err) => console.error("Error fetching student:", err));
  }, [id]);

  if (!student) {
    return (
      <p className="text-gray-500 dark:text-gray-400">
        Loading student info...
      </p>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        {student.name}
      </h2>

      <div className="space-y-2 text-gray-800 dark:text-gray-300">
        <p>
          <strong>Username:</strong> {student.username}
        </p>
        <p>
          <strong>Email:</strong> {student.email}
        </p>
        <p>
          <strong>Phone:</strong> {student.phone}
        </p>
        <p>
          <strong>Website:</strong> {student.website}
        </p>
        <p>
          <strong>Company:</strong> {student.company?.name}
        </p>
      </div>

      <div className="mt-6">
        <Button
          variant="secondary"
          onClick={() => navigate(-1)}
          className="bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600
          text-gray-900 dark:text-gray-100 focus:ring-gray-500"
        >
          Back
        </Button>
      </div>
    </div>
  );
};

export default StudentDetail;
