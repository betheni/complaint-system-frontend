import React from 'react';

function ComplaintsTable({ complaints, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center">
        <p className="text-slate-500">Loading complaints...</p>
      </div>
    );
  }

  if (!complaints || complaints.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center">
        <p className="text-slate-500">No complaints found for this filter</p>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const colors = {
      'Submitted': 'bg-blue-50 text-blue-700 border-blue-200',
      'Under Review': 'bg-amber-50 text-amber-700 border-amber-200',
      'Investigation': 'bg-purple-50 text-purple-700 border-purple-200',
      'Closed': 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
    return colors[status] || 'bg-slate-50 text-slate-700 border-slate-200';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">CRN</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Submitted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {complaints.map((complaint, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-mono font-bold text-slate-800">{complaint.crn}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{complaint.complaintCategory}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${getStatusBadge(complaint.status)}`}>
                    {complaint.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    complaint.submissionType === 'Anonymous' 
                      ? 'bg-slate-100 text-slate-700' 
                      : 'bg-indigo-100 text-indigo-700'
                  }`}>
                    {complaint.submissionType === 'Anonymous' ? '🔒 Anonymous' : '👤 Named'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {new Date(complaint.submittedAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-600">
        Showing {complaints.length} complaint{complaints.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
}

export default ComplaintsTable;
