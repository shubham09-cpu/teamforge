import React from 'react';

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Accepted: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-600',
  Cancelled: 'bg-gray-100 text-gray-500',
};

const InvitationCard = ({ invitation, isLeaderView, onRespond }) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
      <div>
        <p className="font-medium text-gray-800">
          {isLeaderView ? invitation.invited_user_name : invitation.project_title}
        </p>
        {!isLeaderView && (
          <p className="text-sm text-gray-500">Invited by {invitation.invited_by_name}</p>
        )}
        {invitation.message && <p className="text-sm text-gray-500 mt-1">"{invitation.message}"</p>}
        <span className={`inline-block text-xs px-2.5 py-1 rounded-full mt-2 ${statusColors[invitation.status]}`}>
          {invitation.status}
        </span>
      </div>

      {!isLeaderView && invitation.status === 'Pending' && (
        <div className="flex gap-2">
          <button
            onClick={() => onRespond(invitation.invitation_id, 'Accepted')}
            className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Accept
          </button>
          <button
            onClick={() => onRespond(invitation.invitation_id, 'Rejected')}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Decline
          </button>
        </div>
      )}
    </div>
  );
};

export default InvitationCard;