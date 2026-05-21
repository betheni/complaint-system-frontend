import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import LoadingSpinner from '../components/LoadingSpinner';

function AdminComplaintDetails() {
  const { id } = useParams();
  const { token } = useAdmin();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newStatus, setNewStatus] = useState('');
  const [internalNotes, setInternalNotes] = useState('');

  useEffect(() => {
    if (token) {
      fetchComplaintDetails();
    }
  }, [token, id]);

  const fetchComplaintDetails = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/complaints/admin/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setComplaint(data.data);
      setNewStatus(data.data.status);
      setInternalNotes(data.data.internalNotes || '');
    } finally { setLoading(false); }
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/api/complaints/admin/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus, internalNotes })
      });
      const data = await response.json();
      if (data.success) {
        // Redirect back to dashboard with update notification
        navigate('/admin/dashboard?updated=true');
      } else {
        alert('Update failed: ' + (data.message || 'Unknown error'));
      }
    } catch (err) { alert('Update failed'); }
  };

  if (loading) return <LoadingSpinner />;
  if (!complaint) return <div className="p-10 text-center font-bold text-red-500">Complaint not found.</div>;

  const InfoBlock = ({ label, value }) => (
    <div className="mb-4">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-sm font-semibold text-slate-800">{value || 'N/A'}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slt-bg pb-12 animate-slt-gradient-shift">
      <header className="bg-white border-b border-slt-cyan px-8 py-4 flex justify-between items-center sticky top-0 z-40 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slt-primary">Case Review</h1>
          <p className="text-xs font-bold text-slt-primary uppercase tracking-widest font-mono mt-1">CRN: {complaint.crn}</p>
        </div>
        <div className="flex gap-3">
          <a href="/admin/dashboard" className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors inline-block">
            Back to Dashboard
          </a>
          <a href="/admin/complaints" className="px-5 py-2.5 bg-slt-primary text-white rounded-xl font-bold text-sm hover:bg-slt-primary-dark transition-colors inline-block">
            All Complaints
          </a>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-8 mt-8 space-y-8">
        
        {/* Status Update Panel */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6 border-b pb-4">Update Case Status</h2>
          <form onSubmit={handleStatusUpdate} className="flex flex-col md:flex-row gap-4 items-start">
            <select value={newStatus} onChange={e => setNewStatus(e.target.value)} className="w-full md:w-1/3 px-4 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold outline-none focus:border-[#0A4DA2]">
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Investigation">Investigation</option>
              <option value="Closed">Closed</option>
            </select>
            <input type="text" placeholder="Internal Admin Notes (Hidden from user)" value={internalNotes} onChange={e => setInternalNotes(e.target.value)} className="w-full md:w-1/2 px-4 py-3 rounded-xl border-2 border-slate-200 text-sm font-medium outline-none focus:border-[#0A4DA2]" />
            <button type="submit" className="w-full md:w-auto px-8 py-3 bg-[#00C2A8] text-white rounded-xl font-bold hover:bg-teal-600 transition-colors">Update</button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Details Section */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6 border-b pb-4">Incident Details</h2>
            <InfoBlock label="Category" value={complaint.complaintCategory} />
            <InfoBlock label="Date of Incident" value={new Date(complaint.dateOfIncident).toLocaleDateString()} />
            <div className="mb-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Description</p>
              <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-wrap">{complaint.description}</p>
            </div>
            <InfoBlock label="Evidence Available" value={complaint.evidenceAvailable} />
          </div>

          {/* Reporter & Subject Section */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6 border-b pb-4">Reporter Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <InfoBlock label="Submission Type" value={complaint.submissionType} />
                <InfoBlock label="Reporter Category" value={complaint.reporterCategory} />
                {complaint.submissionType === 'Named' && (
                  <>
                    <InfoBlock label="Full Name" value={complaint.fullName} />
                    <InfoBlock label="Contact Details" value={`${complaint.email} / ${complaint.telephone}`} />
                  </>
                )}
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6 border-b pb-4">Subject Information</h2>
              <InfoBlock label="Involves Senior Management" value={complaint.involvesSeniorManagement ? 'Yes ⚠️' : 'No'} />
              {complaint.subjects?.map((sub, i) => (
                <div key={i} className="bg-slate-50 p-3 rounded-lg mb-2 text-sm border border-slate-100">
                  <span className="font-bold">{sub.name}</span> ({sub.department})
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminComplaintDetails;