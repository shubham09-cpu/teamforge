import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import applicationService from '../services/application.service';
import ApplicationCard from '../components/applications/ApplicationCard';

const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await applicationService.getMyApplications();
      setApplications(res.data.applications);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleWithdraw = async (id) => {
    if (!window.confirm('Withdraw this application?')) return;
    await applicationService.withdraw(id);
    load();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <Link to="/dashboard" className="text-sm text-primary-600 hover:underline">&larr; Back to Dashboard</Link>
        <h1 className="text-2xl font-bold text-gray-800 mt-1 mb-6">My Applications</h1>

        {loading ? (
          <p className="text-gray-500 text-sm">Loading...</p>
        ) : applications.length === 0 ? (
          <p className="text-gray-500 text-sm">You haven't applied to any projects yet.</p>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <ApplicationCard
                key={app.application_id}
                application={app}
                isLeaderView={false}
                onWithdraw={handleWithdraw}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationsPage;