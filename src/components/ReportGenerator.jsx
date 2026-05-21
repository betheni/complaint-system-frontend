import React, { useState } from 'react';

function ReportGenerator({ token, onClose }) {
  const [reportType, setReportType] = useState('month');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [reportData, setReportData] = useState(null);

  const generateReport = async () => {
    setLoading(true);
    setMessage(null);

    try {
      const params = new URLSearchParams();
      
      if (reportType === 'month') {
        params.append('month', month);
        params.append('year', year);
      } else {
        params.append('dateFrom', dateFrom);
        params.append('dateTo', dateTo);
      }

      const response = await fetch(
        `http://localhost:5000/api/complaints/admin/report/generate?${params}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Report generation failed');

      setReportData(data.reportData);
      setMessage({ type: 'success', text: 'Report generated successfully' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!reportData) return;

    let content = `COMPLAINT MANAGEMENT SYSTEM - REPORT\n`;
    content += `Period: ${reportData.period}\n\n`;
    content += `SUMMARY\n`;
    content += `Total Complaints: ${reportData.summary.totalComplaints}\n`;
    content += `Anonymous: ${reportData.summary.anonymousCount}\n`;
    content += `Named: ${reportData.summary.namedCount}\n`;
    content += `Escalated: ${reportData.summary.escalatedCount}\n\n`;
    
    content += `BY STATUS\n`;
    reportData.byStatus.forEach(item => {
      content += `${item._id}: ${item.count}\n`;
    });
    content += `\n`;
    
    content += `BY CATEGORY\n`;
    reportData.byCategory.forEach(item => {
      content += `${item._id}: ${item.count}\n`;
    });
    content += `\n`;
    
    content += `COMPLAINT LIST\n`;
    content += `CRN,Category,Status,Type,Date\n`;
    reportData.complaints.forEach(complaint => {
      content += `${complaint.crn},${complaint.category},${complaint.status},${complaint.submissionType},${new Date(complaint.submittedAt).toLocaleDateString()}\n`;
    });

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `report-${reportData.period}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8 max-h-96 overflow-y-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-slate-800">Generate Report</h2>
        <button
          onClick={onClose}
          className="text-slate-500 hover:text-slate-700 text-2xl"
        >
          ✕
        </button>
      </div>

      {/* Message */}
      {message && (
        <div className={`p-4 rounded-lg mb-6 ${
          message.type === 'success'
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message.text}
        </div>
      )}

      {/* Report Type Selection */}
      <div className="mb-6 space-y-4">
        <div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="reportType"
              value="month"
              checked={reportType === 'month'}
              onChange={(e) => setReportType(e.target.value)}
              disabled={loading}
            />
            <span className="font-medium text-slate-700">Monthly Report</span>
          </label>
        </div>

        {reportType === 'month' && (
          <div className="grid grid-cols-2 gap-4 ml-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Month</label>
              <select
                value={month}
                onChange={(e) => setMonth(parseInt(e.target.value))}
                disabled={loading}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              >
                {Array.from({length: 12}, (_, i) => (
                  <option key={i + 1} value={i + 1}>{new Date(2000, i).toLocaleString('default', { month: 'long' })}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Year</label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value))}
                disabled={loading}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        )}

        <div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="reportType"
              value="custom"
              checked={reportType === 'custom'}
              onChange={(e) => setReportType(e.target.value)}
              disabled={loading}
            />
            <span className="font-medium text-slate-700">Custom Date Range</span>
          </label>
        </div>

        {reportType === 'custom' && (
          <div className="grid grid-cols-2 gap-4 ml-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">From</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                disabled={loading}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">To</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                disabled={loading}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        )}
      </div>

      {/* Generate Button */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={generateReport}
          disabled={loading || (reportType === 'custom' && (!dateFrom || !dateTo))}
          className="flex-1 px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Generate Report'}
        </button>
      </div>

      {/* Report Preview */}
      {reportData && (
        <div className="space-y-4 border-t border-slate-200 pt-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Total Complaints</p>
              <p className="text-2xl font-black text-blue-700">{reportData.summary.totalComplaints}</p>
            </div>
            <div className="bg-slate-100 p-4 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Anonymous</p>
              <p className="text-2xl font-black text-slate-700">{reportData.summary.anonymousCount}</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Named</p>
              <p className="text-2xl font-black text-indigo-700">{reportData.summary.namedCount}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Escalated</p>
              <p className="text-2xl font-black text-red-700">{reportData.summary.escalatedCount}</p>
            </div>
          </div>

          <button
            onClick={downloadPDF}
            className="w-full px-6 py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700"
          >
            ⬇️ Download Report (TXT)
          </button>
        </div>
      )}
    </div>
  );
}

export default ReportGenerator;
