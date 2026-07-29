import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <h1 className="text-4xl font-bold text-primary-700 mb-4">TeamForge</h1>
      <p className="text-gray-600 max-w-md mb-6">
        Skill-Based Team Formation and Collaboration Platform for College Students
      </p>
      <div className="flex gap-4">
        <Link to="/login" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          Login
        </Link>
        <Link to="/register" className="px-6 py-2 border border-primary-600 text-primary-700 rounded-lg hover:bg-primary-50">
          Register
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;