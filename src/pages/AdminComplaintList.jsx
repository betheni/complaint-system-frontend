import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import LoadingSpinner from '../components/LoadingSpinner';

function AdminComplaintList() {
  const { token } = useAdmin();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Filters
  const [filters, setFilters] = useState({ search: '', status: '', category: '', submissionType: '', escalation: '' });

  useEffect(() => {
    if (token) {
      fetchComplaints(1);
      
      // Auto-refresh every 5 seconds
      const interval = setInterval(() => {
        fetchComplaints(currentPage);
      }, 5000);
      
      return () => clearInterval(interval);
    }
  }, [token]);

  const fetchComplaints = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 10, ...filters });
      // Remove empty filters
      Object.keys(filters).forEach(key => !filters[key] && params.delete(key));

      const response = await fetch(`http://localhost:5000/api/complaints/admin/list?${params}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      
      const data = await response.json();
      setComplaints(data.data || []);
      setCurrentPage(data.currentPage || 1);
      setTotalPages(data.pages || 1);
      setTotalCount(data.total || 0);
    } catch (err) {
      console.error('Fetch complaints error:', err);
    } finally { 
      setLoading(false); 
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      'Submitted': 'bg-blue-100 text-blue-800 border-blue-200',
      'Under Review': 'bg-amber-100 text-amber-800 border-amber-200',
      'Investigation': 'bg-purple-100 text-purple-800 border-purple-200',
      'Closed': 'bg-emerald-100 text-emerald-800 border-emerald-200'
    };
    return <span className={`px-3 py-1 rounded-full text-xs font-bold border ${colors[status] || 'bg-gray-100 text-gray-800'}`}>{status}</span>;
  };

  return (
    <div className="min-h-screen bg-slt-bg pb-12 animate-slt-gradient-shift">
      <header className="bg-white border-b border-slt-cyan px-8 py-4 flex justify-between items-center sticky top-0 z-40 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slt-primary">Complaint Management</h1>
          <p className="text-xs font-bold text-slt-cyan uppercase tracking-widest">Total Records: {totalCount}</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => fetchComplaints(currentPage)}
            className="px-4 py-2.5 border border-slt-cyan text-slt-primary rounded-xl font-bold text-sm hover:bg-slt-primary hover:text-white transition-colors"
          >
            Refresh
          </button>
          <a href="/admin/dashboard" className="px-5 py-2.5 bg-slt-primary text-white rounded-xl font-bold text-sm hover:bg-slt-primary-dark transition-colors inline-block">
            Dashboard
          </a>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 mt-8 space-y-6">
        {/* Filter Section */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input type="text" placeholder="Search CRN or Name..." value={filters.search} onChange={e => setFilters({...filters, search: e.target.value})} className="col-span-2 px-4 py-2 border-2 border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-[#0A4DA2]" />
            <select value={filters.status} onChange={e => setFilters({...filters, status: e.target.value})} className="px-4 py-2 border-2 border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-[#0A4DA2]">
              <option value="">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Investigation">Investigation</option>
              <option value="Closed">Closed</option>
            </select>
            <select value={filters.submissionType} onChange={e => setFilters({...filters, submissionType: e.target.value})} className="px-4 py-2 border-2 border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-[#0A4DA2]">
              <option value="">All Types</option>
              <option value="Named">Named</option>
              <option value="Anonymous">Anonymous</option>
            </select>
            <div className="flex gap-2">
              <button onClick={() => fetchComplaints(1)} className="flex-1 bg-[#0A4DA2] text-white rounded-xl font-bold text-sm hover:bg-[#072F6B]">Search</button>
              <button onClick={() => { setFilters({ search: '', status: '', category: '', submissionType: '', escalation: '' }); setTimeout(() => fetchComplaints(1), 0); }} className="flex-1 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200">Clear</button>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b-2 border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4">CRN</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Reporter</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr><td colSpan="7" className="p-8 text-center"><LoadingSpinner /></td></tr>
                ) : complaints.length === 0 ? (
                  <tr><td colSpan="7" className="p-8 text-center text-slate-500 font-medium">No complaints found</td></tr>
                ) : complaints.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4"><span className="font-mono text-sm font-bold text-[#0A4DA2] bg-blue-50 px-2 py-1 rounded">{c.crn}</span></td>
                    <td className="p-4 font-semibold text-sm text-slate-700">{c.submissionType}</td>
                    <td className="p-4 text-sm text-slate-600 font-medium">{c.complaintCategory}</td>
                    <td className="p-4 text-sm font-bold text-slate-800">{c.submissionType === 'Named' ? c.fullName : 'Confidential'}</td>
                    <td className="p-4 text-sm text-slate-500">{new Date(c.submittedAt).toLocaleDateString()}</td>
                    <td className="p-4">{getStatusBadge(c.status)}</td>
                    <td className="p-4">
                      <a href={`/admin/complaints/${c._id}`} className="px-4 py-1.5 bg-slate-100 text-[#0A4DA2] text-xs font-bold rounded-lg hover:bg-[#0A4DA2] hover:text-white transition-colors inline-block">
                        Review
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => fetchComplaints(page)}
                className={`px-3 py-2 rounded-lg text-sm font-bold transition-colors ${
                  currentPage === page
                    ? 'bg-[#0A4DA2] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminComplaintList;