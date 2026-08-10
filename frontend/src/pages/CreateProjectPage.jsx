import React from 'react';
import { Link } from 'react-router-dom';
import ProjectForm from '../components/projects/ProjectForm';

const CreateProjectPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <Link to="/projects" className="text-sm text-primary-600 hover:underline">&larr; Back to Projects</Link>
        <h1 className="text-2xl font-bold text-gray-800 mt-1 mb-6">Create a New Project</h1>
        <ProjectForm />
      </div>
    </div>
  );
};

export default CreateProjectPage;