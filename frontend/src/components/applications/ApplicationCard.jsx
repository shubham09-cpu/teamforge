import React from 'react';

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Accepted: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-600',
  Withdrawn: 'bg-gray-100 text-gray-500',
};

const ApplicationCard = ({ application, isLeaderView, onRespond, onWithdraw }) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
      <div>
        <p className="font-medium text-gray-800">
          {isLeaderView ? application.applicant_name : application.project_title}
        </p>
        {application.message && <p className="text-sm text-gray-500 mt-1">"{application.message}"</p>}
        <span className={`inline-block text-xs px-2.5 py-1 rounded-full mt-2 ${statusColors[application.status]}`}>
          {application.status}
        </span>
      </div>

      <div className="flex gap-2">
        {isLeaderView && application.status === 'Pending' && (
          <>
            <button
              onClick={() => onRespond(application.application_id, 'Accepted')}
              className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Accept
            </button>
            <button
              onClick={() => onRespond(application.application_id, 'Rejected')}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Reject
            </button>
          </>
        )}
        {!isLeaderView && application.status === 'Pending' && (
          <button
            onClick={() => onWithdraw(application.application_id)}
            className="px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
          >
            Withdraw
          </button>
        )}
      </div>
    </div>
  );
};

export default ApplicationCard;