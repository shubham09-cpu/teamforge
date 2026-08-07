import React, { useState, useEffect } from 'react';
import profileService from '../../services/profile.service';
import { EXPERIENCE_LEVELS, AVAILABILITY_OPTIONS } from '../../utils/constants';

const ProfileForm = ({ initialProfile, onSaved }) => {
  const [formData, setFormData] = useState({
    branch: '', year: '', rollNumber: '', experienceLevel: 'Beginner',
    githubLink: '', portfolioLink: '', bio: '', availability: 'Available',
    lookingForTeam: true,
  });
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState([]); // [{ skillName, proficiency }]
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Pre-fill form when an existing profile is passed in
  useEffect(() => {
    if (initialProfile?.profile) {
      const p = initialProfile.profile;
      setFormData({
        branch: p.branch || '',
        year: p.year || '',
        rollNumber: p.roll_number || '',
        experienceLevel: p.experience_level || 'Beginner',
        githubLink: p.github_link || '',
        portfolioLink: p.portfolio_link || '',
        bio: p.bio || '',
        availability: p.availability || 'Available',
        lookingForTeam: !!p.looking_for_team,
      });
    }
    if (initialProfile?.skills) {
      setSkills(initialProfile.skills.map((s) => ({
        skillName: s.skill_name, proficiency: s.proficiency,
      })));
    }
  }, [initialProfile]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (skills.some((s) => s.skillName.toLowerCase() === trimmed.toLowerCase())) {
      setSkillInput('');
      return;
    }
    setSkills([...skills, { skillName: trimmed, proficiency: 'Intermediate' }]);
    setSkillInput('');
  };

  const updateSkillProficiency = (index, proficiency) => {
    const updated = [...skills];
    updated[index].proficiency = proficiency;
    setSkills(updated);
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await profileService.updateProfile(formData);
      await profileService.updateSkills(skills);
      setMessage('Profile saved successfully!');
      if (onSaved) onSaved();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      {message && (
        <div className="bg-primary-50 text-primary-700 text-sm rounded-lg px-4 py-2">{message}</div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
          <input
            type="text" name="branch" value={formData.branch} onChange={handleChange}
            placeholder="Computer Science"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
          <select
            name="year" value={formData.year} onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Select year</option>
            {[1, 2, 3, 4].map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
          <input
            type="text" name="rollNumber" value={formData.rollNumber} onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
          <select
            name="experienceLevel" value={formData.experienceLevel} onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {EXPERIENCE_LEVELS.map((lvl) => <option key={lvl} value={lvl}>{lvl}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">GitHub Link</label>
          <input
            type="url" name="githubLink" value={formData.githubLink} onChange={handleChange}
            placeholder="https://github.com/username"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio Link</label>
          <input
            type="url" name="portfolioLink" value={formData.portfolioLink} onChange={handleChange}
            placeholder="https://yourportfolio.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
        <textarea
          name="bio" value={formData.bio} onChange={handleChange} rows={3}
          placeholder="Tell others about yourself..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
          <select
            name="availability" value={formData.availability} onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {AVAILABILITY_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 pb-2">
          <input
            type="checkbox" name="lookingForTeam" checked={formData.lookingForTeam} onChange={handleChange}
            className="w-4 h-4"
          />
          <label className="text-sm text-gray-700">Looking for a team</label>
        </div>
      </div>

      {/* Skills section */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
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
                  value={s.proficiency}
                  onChange={(e) => updateSkillProficiency(i, e.target.value)}
                  className="text-xs border border-gray-300 rounded px-2 py-1"
                >
                  {EXPERIENCE_LEVELS.map((lvl) => <option key={lvl} value={lvl}>{lvl}</option>)}
                </select>
                <button type="button" onClick={() => removeSkill(i)} className="text-red-500 text-xs hover:underline">
                  Remove
                </button>
              </div>
            </div>
          ))}
          {skills.length === 0 && (
            <p className="text-xs text-gray-400">No skills added yet.</p>
          )}
        </div>
      </div>

      <button
        type="submit" disabled={saving}
        className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 transition disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  );
};

export default ProfileForm;