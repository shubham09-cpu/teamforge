import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import projectService from '../services/project.service';
import ProjectDetails from '../components/projects/ProjectDetails';
import ProjectForm from '../components/projects/ProjectForm';

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const loadProject = async () => {
    setLoading(true);
    try {
      const res = await projectService.getProjectById(id);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await projectService.deleteProject(id);
      navigate('/projects');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete project');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!data?.project) return <div className="min-h-screen flex items-center justify-center">Project not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <Link to="/projects" className="text-sm text-primary-600 hover:underline">&larr; Back to Projects</Link>
        <div className="mt-4">
          {editing ? (
            <ProjectForm
              projectId={id}
              initialData={data}
              onSaved={() => { setEditing(false); loadProject(); }}
            />
          ) : (
            <ProjectDetails
              project={data.project}
              skills={data.skills}
              onEdit={() => setEditing(true)}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;