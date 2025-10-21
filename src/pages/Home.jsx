// src/pages/Home.jsx
import React from "react";

/**
 * Home page
 * Displays welcome message only
 */
const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
      {/* Welcome section */}
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8 text-center hover:shadow-gray-400/40 transition-shadow">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          Welcome to Nursing Students Portal
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Use the navigation menu above to view students or manage tasks.
        </p>
      </div>

      {/* small info card */}
      <div className="bg-teal-500 dark:bg-teal-600 shadow-md rounded-xl p-6 text-white text-center max-w-md">
        <p className="text-lg font-semibold">Quick Tip:</p>
        <p className="text-sm">Click "Students" to view the list of nursing students or "Tasks" to manage tasks.</p>
      </div>
    </div>
  );
};

export default Home;
