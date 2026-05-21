import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { useNavigate, useLocation } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function AdminDashboard() {
  const { admin, token, logout } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');
  const [complaints, setComplaints] = useState([]);
  const [chartData, setChartData] = useState({
    pieData: [],
    barData: []
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [notification, setNotification] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  // Report generation state
  const [reportMonth, setReportMonth] = useState('');
  const [reportYear, setReportYear] = useState('');
  const [reportDateFrom, setReportDateFrom] = useState('');
  const [reportDateTo, setReportDateTo] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Check for update notification and trigger data refresh
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('updated') === 'true') {
      setNotification('Status updated successfully — dashboard refreshing.');
      setRefreshTrigger(prev => prev + 1);
      // Clear the query param from URL without triggering a navigation
      window.history.replaceState({}, '', location.pathname);
    }
  }, [location.search]);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  useEffect(() => {
    if (!token) return;

    fetchFilteredData();
  }, [token, filterType, currentPage, refreshTrigger]);

  const fetchFilteredData = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:5000/api/complaints/admin/filter?filterType=${filterType}&page=${currentPage}&limit=10`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (!response.ok) throw new Error('Failed to fetch filtered data');

      const data = await response.json();
      setStats(data.data.stats);
      setComplaints(data.data.complaints || []);
      setCurrentPage(data.data.pagination.page);
      setTotalPages(data.data.pagination.pages);

      // Prepare chart data
      const pieData = [
        { name: 'Anonymous', value: data.data.stats.submissionTypeCount?.find(item => item._id === 'Anonymous')?.count || 0 },
        { name: 'Named', value: data.data.stats.submissionTypeCount?.find(item => item._id === 'Named')?.count || 0 }
      ];

      const barData = (data.data.stats.complaintsPerDay || []).map(item => ({
        date: item._id,
        count: item.count
      }));

      setChartData({
        pieData: pieData.filter(item => item.value > 0),
        barData: barData
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterClick = (type) => {
    setFilterType(type);
    setCurrentPage(1);
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    setIsGenerating(true);

    try {
      const params = new URLSearchParams();

      // If month/year selected, generate custom date range
      if (reportMonth && reportYear) {
        const year = parseInt(reportYear);
        const month = parseInt(reportMonth);
        const from = new Date(year, month - 1, 1);
        const to = new Date(year, month, 0, 23, 59, 59, 999);
        params.append('dateFrom', from.toISOString().split('T')[0]);
        params.append('dateTo', to.toISOString().split('T')[0]);
        params.append('filterType', 'custom');
      } else if (reportDateFrom && reportDateTo) {
        params.append('dateFrom', reportDateFrom);
        params.append('dateTo', reportDateTo);
        params.append('filterType', 'custom');
      } else if (filterType !== 'all') {
        params.append('filterType', filterType);
      }

      const response = await fetch(
        `http://localhost:5000/api/complaints/admin/report/pdf?${params.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (!response.ok) throw new Error('Failed to generate PDF report');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `complaint-report-${new Date().toISOString().slice(0, 10)}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('PDF generation error:', err);
      alert('Failed to generate PDF report. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getStatusBadgeClass = (status) => {
    const classes = {
      'Submitted': 'bg-blue-50 text-blue-700 border border-blue-200',
      'Under Review': 'bg-amber-50 text-amber-700 border border-amber-200',
      'Investigation': 'bg-purple-50 text-purple-700 border border-purple-200',
      'Closed': 'bg-emerald-50 text-emerald-700 border border-emerald-200'
    };
    return classes[status] || 'bg-slate-50 text-slate-700 border border-slate-200';
  };

  if (loading && !stats) return <LoadingSpinner message="Loading dashboard..." />;

  const statCards = [
    { title: 'Total Complaints', value: stats?.total || 0, key: 'all', color: 'border-slt-primary text-slt-primary bg-blue-50' },
    { title: 'Today', value: stats?.complaintsToday || 0, key: 'today', color: 'border-slt-cyan text-slt-cyan bg-teal-50' },
    { title: 'This Week', value: stats?.complaintsWeek || 0, key: 'week', color: 'border-slt-primary text-slt-primary bg-cyan-50' },
    { title: 'Anonymous', value: stats?.anonymousCount || 0, key: 'anonymous', color: 'border-slate-500 text-slate-700 bg-slate-100' },
    { title: 'Named', value: stats?.namedCount || 0, key: 'named', color: 'border-slt-primary text-slt-primary bg-indigo-50' },
    { title: 'Escalated Cases', value: stats?.escalatedCount || 0, key: 'escalated', color: 'border-red-500 text-red-700 bg-red-50' }
  ];

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 6 }, (_, i) => new Date().getFullYear() - i);

  return (
    <div className="min-h-screen bg-slt-bg pb-12 animate-slt-gradient-shift">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slt-cyan px-8 py-4 flex justify-between items-center sticky top-0 z-40 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slt-primary">Admin Dashboard</h1>
          <p className="text-xs font-bold text-slt-cyan uppercase tracking-widest">Internal Affairs Unit</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-slt-primary">{admin?.name || 'Administrator'}</p>
            <p className="text-xs text-slate-500">{admin?.role || 'System Admin'}</p>
          </div>

          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-slt-primary hover:bg-slt-primary-dark text-white rounded-lg text-sm font-bold transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 mt-10 space-y-8">
        {/* Notification Banner */}
        {notification && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-6 py-4 rounded-xl shadow-sm flex items-center gap-3 animate-pulse">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p className="font-medium">{notification}</p>
          </div>
        )}

        {/* Filter Cards - Top Section */}
        <section>
          <h2 className="text-lg font-bold text-slt-primary mb-4 uppercase tracking-wider">System Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {statCards.map((card) => (
              <div
                key={card.key}
                onClick={() => handleFilterClick(card.key)}
                className={`p-6 rounded-2xl border-2 ${card.color} flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md hover:scale-105 cursor-pointer transition-all duration-200 ${
                  filterType === card.key ? 'ring-4 ring-slt-primary ring-opacity-50' : ''
                }`}
              >
                <h3 className="text-xs font-bold uppercase tracking-wide opacity-80 mb-2">{card.title}</h3>
                <p className="text-4xl font-black">{card.value || 0}</p>
                {filterType === card.key && (
                  <p className="text-xs mt-2 font-medium text-slt-primary">● Active</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pie Chart - Anonymous vs Named */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slt-primary mb-4">Anonymous vs Named Complaints</h3>
            {chartData.pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData.pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    labelLine={false}
                    label={({ name, value, percent }) => `${name}: ${value} (${Math.round(percent * 100)}%)`}
                  >
                    {chartData.pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={['#4F46E5', '#10B981'][index % 2]}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-slate-400">No data available</div>
            )}
          </section>

          {/* Bar Chart - Complaints per Day */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slt-primary mb-4">Complaints per Day (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData.barData}>
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend verticalAlign="top" height={36} />
                <Bar dataKey="count" barSize={20} fill="#4F46E5" />
              </BarChart>
            </ResponsiveContainer>
          </section>
        </div>

        {/* Complaint Table Section */}
        <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slt-primary">Filtered Complaints</h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600">Page {currentPage} of {totalPages}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 bg-slt-primary text-white rounded hover:bg-slt-primary-dark transition-colors disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 bg-slt-primary text-white rounded hover:bg-slt-primary-dark transition-colors disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {complaints.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-3 px-4 text-left text-sm font-bold text-slate-700">CRN</th>
                    <th className="py-3 px-4 text-left text-sm font-bold text-slate-700">Title</th>
                    <th className="py-3 px-4 text-left text-sm font-bold text-slate-700">Category</th>
                    <th className="py-3 px-4 text-left text-sm font-bold text-slate-700">Status</th>
                    <th className="py-3 px-4 text-left text-sm font-bold text-slate-700">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map((complaint) => (
                    <tr
                      key={complaint._id}
                      onClick={() => navigate(`/admin/complaints/${complaint._id}`)}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-4 text-sm font-medium text-slt-primary">{complaint.crn}</td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {complaint.description.length > 40
                          ? complaint.description.substring(0, 40) + '...'
                          : complaint.description}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">{complaint.complaintCategory}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(complaint.status)}`}>
                          {complaint.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {new Date(complaint.submittedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center text-slate-500 py-8">No complaints found for this filter.</p>
          )}
        </section>

        {/* Report Generation Section */}
        <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slt-primary mb-4">Generate Report</h3>
          <form onSubmit={handleGenerateReport}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Month</label>
                <select
                  value={reportMonth}
                  onChange={(e) => setReportMonth(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slt-primary"
                >
                  <option value="">All Months</option>
                  {months.map((month, idx) => (
                    <option key={idx} value={idx + 1}>{month}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Year</label>
                <select
                  value={reportYear}
                  onChange={(e) => setReportYear(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slt-primary"
                >
                  <option value="">All Years</option>
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date From</label>
                <input
                  type="date"
                  value={reportDateFrom}
                  onChange={(e) => setReportDateFrom(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slt-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date To</label>
                <input
                  type="date"
                  value={reportDateTo}
                  onChange={(e) => setReportDateTo(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slt-primary"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={isGenerating}
                className="px-5 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors shadow-md disabled:opacity-50"
              >
                {isGenerating ? 'Generating...' : 'Download PDF Report'}
              </button>
              <span className="text-sm text-slate-500">
                {reportMonth || reportDateFrom
                  ? `Report will use selected date range.`
                  : `Report will use current filter (${filterType === 'all' ? 'All Complaints' : filterType}).`}
              </span>
            </div>
          </form>
        </section>

        {/* Breakdown Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider border-b pb-4">Complaints by Status</h2>
            <div className="space-y-4">
              {stats?.byStatus?.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span className="font-bold text-slate-700 text-sm">{item._id || 'Unknown'}</span>
                  <span className="bg-white px-4 py-1 rounded-full text-sm font-black text-[#0A4DA2] border border-slate-200">{item.count}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider border-b pb-4">Top Categories</h2>
            <div className="space-y-4">
              {stats?.byCategory?.slice(0, 5).map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span className="font-bold text-slate-700 text-sm">{item._id || 'Unknown'}</span>
                  <span className="bg-white px-4 py-1 rounded-full text-sm font-black text-[#00C2A8] border border-slate-200">{item.count}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
