import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import projectService from '../services/project.service';
import ProjectCard from '../components/projects/ProjectCard';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState('');

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await projectService.browseProjects({ search, domain });
      setProjects(res.data.projects);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    loadProjects();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <Link to="/dashboard" className="text-sm text-primary-600 hover:underline">&larr; Back to Dashboard</Link>
            <h1 className="text-2xl font-bold text-gray-800 mt-1">Browse Projects</h1>
          </div>
          <Link to="/projects/new" className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm hover:bg-primary-700">
            + Create Project
          </Link>
        </div>

        <form onSubmit={handleFilter} className="flex gap-3 mb-6">
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or description..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="text" value={domain} onChange={(e) => setDomain(e.target.value)}
            placeholder="Filter by domain..."
            className="w-48 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button type="submit" className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-900">
            Search
          </button>
        </form>

        {loading ? (
          <p className="text-gray-500 text-sm">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="text-gray-500 text-sm">No projects found. Be the first to create one!</p>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {projects.map((p) => <ProjectCard key={p.project_id} project={p} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;