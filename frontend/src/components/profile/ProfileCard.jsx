import React from 'react';

const ProfileCard = ({ profile, skills }) => {
  if (!profile) {
    return (
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-sm text-gray-500">
        No profile created yet. Fill the form to get started.
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-3">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-bold text-gray-800">{profile.name}</h2>
          <p className="text-sm text-gray-500">{profile.branch} {profile.year ? `• Year ${profile.year}` : ''}</p>
        </div>
        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
          profile.availability === 'Available' ? 'bg-green-100 text-green-700' :
          profile.availability === 'Busy' ? 'bg-yellow-100 text-yellow-700' :
          'bg-gray-100 text-gray-600'
        }`}>
          {profile.availability}
        </span>
      </div>

      {profile.bio && <p className="text-sm text-gray-600">{profile.bio}</p>}

      <div className="flex gap-3 text-sm">
        {profile.github_link && (
          <a href={profile.github_link} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline">
            GitHub
          </a>
        )}
        {profile.portfolio_link && (
          <a href={profile.portfolio_link} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline">
            Portfolio
          </a>
        )}
      </div>

      <div>
        <p className="text-xs text-gray-400 mb-1">Experience: {profile.experience_level}</p>
        <div className="flex flex-wrap gap-2">
          {skills?.map((s) => (
            <span key={s.user_skill_id} className="text-xs bg-primary-50 text-primary-700 px-2.5 py-1 rounded-full">
              {s.skill_name} · {s.proficiency}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;