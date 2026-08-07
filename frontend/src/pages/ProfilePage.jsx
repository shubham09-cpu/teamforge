import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import profileService from '../services/profile.service';
import ProfileForm from '../components/profile/ProfileForm';
import ProfileCard from '../components/profile/ProfileCard';

const ProfilePage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const loadProfile = async () => {
    setLoading(true);
    try {
      const res = await profileService.getMyProfile();
      setData(res.data);
      // If no profile exists yet, open the form immediately
      if (!res.data.profile) setEditing(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <Link to="/dashboard" className="text-sm text-primary-600 hover:underline">&larr; Back to Dashboard</Link>
            <h1 className="text-2xl font-bold text-gray-800 mt-1">My Profile</h1>
          </div>
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm hover:bg-primary-700"
            >
              Edit Profile
            </button>
          )}
        </div>

        {editing ? (
          <ProfileForm
            initialProfile={data}
            onSaved={() => { setEditing(false); loadProfile(); }}
          />
        ) : (
          <ProfileCard profile={data?.profile} skills={data?.skills} />
        )}
      </div>
    </div>
  );
};

export default ProfilePage;