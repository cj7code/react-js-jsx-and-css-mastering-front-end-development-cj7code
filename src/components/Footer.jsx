// src/components/Footer.jsx
import React from "react";

// Footer component: styled like Navbar
const Footer = () => {
  return (
    <footer className="bg-teal-600 dark:bg-gray-900 shadow-md mt-auto">
      <div className="max-w-7xl mx-auto py-4 px-6 flex items-center justify-center">
        <p className="text-white text-sm font-medium tracking-wide">
          © {new Date().getFullYear()} Nursing Students Portal. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
