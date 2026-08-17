import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import applicationService from '../../services/application.service';

const ProjectDetails = ({ project, skills, onEdit, onDelete }) => {
  const { user } = useAuth();
  const isLeader = user?.user_id === project.leader_id;
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [message, setMessage] = useState('');

  const handleApply = async () => {
    setApplying(true);
    try {
      await applicationService.apply(project.project_id, message);
      setApplied(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold text-gray-800">{project.title}</h1>
          <p className="text-sm text-gray-500 mt-1">Led by {project.leader_name}</p>
        </div>
        {isLeader && (
          <div className="flex gap-2">
            <button onClick={onEdit} className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
              Edit
            </button>
            <button onClick={onDelete} className="px-3 py-1.5 text-sm border border-red-200 text-red-600 rounded-lg hover:bg-red-50">
              Delete
            </button>
          </div>
        )}
      </div>

      <p className="text-gray-600 text-sm">{project.description}</p>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-gray-400 text-xs">Domain</p>
          <p className="text-gray-700 font-medium">{project.domain || 'General'}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Team Size</p>
          <p className="text-gray-700 font-medium">{project.team_size}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Members Needed</p>
          <p className="text-gray-700 font-medium">{project.members_required}</p>
        </div>
      </div>

      <div>
        <p className="text-xs text-gray-400 mb-2">Required Skills</p>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span
              key={s.project_skill_id}
              className={`text-xs px-2.5 py-1 rounded-full ${
                s.importance === 'Must Have' ? 'bg-primary-50 text-primary-700' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {s.skill_name} · {s.importance}
            </span>
          ))}
          {skills.length === 0 && <span className="text-xs text-gray-400">No skills specified yet.</span>}
        </div>
      </div>

      {!isLeader && (
        <div className="border-t border-gray-100 pt-4">
          {applied ? (
            <p className="text-sm text-green-600">✓ Application submitted!</p>
          ) : (
            <div className="space-y-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Optional message to the project leader..."
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                onClick={handleApply}
                disabled={applying}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm hover:bg-primary-700 disabled:opacity-50"
              >
                {applying ? 'Applying...' : 'Apply to this Project'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;