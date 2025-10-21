// src/pages/StudentList.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

/**
 * Student list page
 * Displays all students fetched from API
 */
const StudentList = ({ students }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4">Nursing Students</h2>
      <ul className="space-y-2">
        {students.map((student) => (
          <li
            key={student.id}
            className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-700"
          >
            <span>{student.name}</span>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate(`/student/${student.id}`)}
            >
              View
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
