import React from 'react';
import { Link } from 'react-router-dom';

const statusColors = {
  'Open': 'bg-green-100 text-green-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  'Team Formed': 'bg-purple-100 text-purple-700',
  'Completed': 'bg-gray-100 text-gray-600',
  'Cancelled': 'bg-red-100 text-red-600',
};

const ProjectCard = ({ project }) => {
  return (
    <Link
      to={`/projects/${project.project_id}`}
      className="block bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-800">{project.title}</h3>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[project.project_status] || 'bg-gray-100'}`}>
          {project.project_status}
        </span>
      </div>

      <p className="text-sm text-gray-500 line-clamp-2 mb-3">{project.description}</p>

      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>{project.domain || 'General'}</span>
        <span>{project.members_required} member(s) needed</span>
      </div>

      <div className="text-xs text-gray-400 mt-1">
        Led by <span className="text-gray-600 font-medium">{project.leader_name}</span>
      </div>
    </Link>
  );
};

export default ProjectCard;