import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import projectService from '../../services/project.service';

const ProjectForm = ({ initialData, projectId, onSaved }) => {
  const navigate = useNavigate();
  const isEditMode = !!projectId;

  const [formData, setFormData] = useState({
    title: '', description: '', domain: '', teamSize: 1, membersRequired: 1, deadline: '',
  });
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState([]); // [{ skillName, importance }]
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData?.project) {
      const p = initialData.project;
      setFormData({
        title: p.title, description: p.description, domain: p.domain || '',
        teamSize: p.team_size, membersRequired: p.members_required,
        deadline: p.deadline || '',
      });
    }
    if (initialData?.skills) {
      setSkills(initialData.skills.map((s) => ({ skillName: s.skill_name, importance: s.importance })));
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (skills.some((s) => s.skillName.toLowerCase() === trimmed.toLowerCase())) {
      setSkillInput('');
      return;
    }
    setSkills([...skills, { skillName: trimmed, importance: 'Must Have' }]);
    setSkillInput('');
  };

  const updateImportance = (index, importance) => {
    const updated = [...skills];
    updated[index].importance = importance;
    setSkills(updated);
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      let id = projectId;
      if (isEditMode) {
        await projectService.updateProject(projectId, formData);
      } else {
        const res = await projectService.createProject(formData);
        id = res.data.project.project_id;
      }

      if (skills.length > 0) {
        await projectService.updateProjectSkills(id, skills);
      }

      if (onSaved) onSaved(id);
      else navigate(`/projects/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-2">{error}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Project Title</label>
        <input
          type="text" name="title" value={formData.title} onChange={handleChange} required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="e.g. AI-Based Attendance System"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          name="description" value={formData.description} onChange={handleChange} required rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="What is this project about?"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Domain</label>
          <input
            type="text" name="domain" value={formData.domain} onChange={handleChange}
            placeholder="e.g. Web Development, ML, IoT"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
          <input
            type="date" name="deadline" value={formData.deadline} onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Team Size</label>
          <input
            type="number" name="teamSize" min="1" value={formData.teamSize} onChange={handleChange} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Members Required Now</label>
          <input
            type="number" name="membersRequired" min="1" value={formData.membersRequired} onChange={handleChange} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Required skills */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills</label>
        <div className="flex gap-2 mb-3">
          <input
            type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
            placeholder="Type a skill and press Enter (e.g. React)"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button type="button" onClick={addSkill} className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm hover:bg-primary-700">
            Add
          </button>
        </div>

        <div className="space-y-2">
          {skills.map((s, i) => (
            <div key={i} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg">
              <span className="text-sm font-medium text-gray-800">{s.skillName}</span>
              <div className="flex items-center gap-2">
                <select
                  value={s.importance}
                  onChange={(e) => updateImportance(i, e.target.value)}
                  className="text-xs border border-gray-300 rounded px-2 py-1"
                >
                  <option value="Must Have">Must Have</option>
                  <option value="Good to Have">Good to Have</option>
                </select>
                <button type="button" onClick={() => removeSkill(i)} className="text-red-500 text-xs hover:underline">
                  Remove
                </button>
              </div>
            </div>
          ))}
          {skills.length === 0 && <p className="text-xs text-gray-400">No skills added yet.</p>}
        </div>
      </div>

      <button
        type="submit" disabled={saving}
        className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 transition disabled:opacity-50"
      >
        {saving ? 'Saving...' : isEditMode ? 'Update Project' : 'Create Project'}
      </button>
    </form>
  );
};

export default ProjectForm;