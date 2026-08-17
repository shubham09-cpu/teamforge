import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import invitationService from '../services/invitation.service';
import InvitationCard from '../components/invitations/InvitationCard';

const InvitationsPage = () => {
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await invitationService.getMyInvitations();
      setInvitations(res.data.invitations);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleRespond = async (id, status) => {
    await invitationService.respond(id, status);
    load();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <Link to="/dashboard" className="text-sm text-primary-600 hover:underline">&larr; Back to Dashboard</Link>
        <h1 className="text-2xl font-bold text-gray-800 mt-1 mb-6">My Invitations</h1>

        {loading ? (
          <p className="text-gray-500 text-sm">Loading...</p>
        ) : invitations.length === 0 ? (
          <p className="text-gray-500 text-sm">No invitations yet.</p>
        ) : (
          <div className="space-y-3">
            {invitations.map((inv) => (
              <InvitationCard
                key={inv.invitation_id}
                invitation={inv}
                isLeaderView={false}
                onRespond={handleRespond}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InvitationsPage;