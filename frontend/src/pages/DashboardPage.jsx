import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Welcome, {user?.name} 👋</h1>
          <button onClick={logout} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100">
            Logout
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Link to="/profile" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
            <h2 className="font-semibold text-gray-800 mb-1">My Profile</h2>
            <p className="text-sm text-gray-500">Manage your skills, branch, availability</p>
          </Link>

          <Link to="/projects" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
            <h2 className="font-semibold text-gray-800 mb-1">Projects</h2>
            <p className="text-sm text-gray-500">Browse projects or create your own</p>
          </Link>

          <Link to="/applications" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
            <h2 className="font-semibold text-gray-800 mb-1">My Applications</h2>
            <p className="text-sm text-gray-500">Track projects you've applied to</p>
          </Link>

          <Link to="/invitations" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
            <h2 className="font-semibold text-gray-800 mb-1">My Invitations</h2>
            <p className="text-sm text-gray-500">Respond to team invitations</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;