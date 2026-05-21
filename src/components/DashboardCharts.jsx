import React, { useState } from 'react';

function DashboardCharts({ stats, filterType }) {
  const [chartType, setChartType] = useState('status');

  if (!stats) return null;

  // Prepare data for status pie chart
  const statusData = stats.byStatus?.map(item => ({
    name: item._id || 'Unknown',
    value: item.count
  })) || [];

  // Prepare data for category pie chart
  const categoryData = stats.byCategory?.map(item => ({
    name: item._id || 'Other',
    value: item.count
  })) || [];

  // Prepare data for complaints per day
  const dayData = stats.complaintsPerDay?.map(item => ({
    date: item._id,
    count: item.count
  })) || [];

  // Prepare data for submission type
  const submissionData = stats.submissionTypeCount?.map(item => ({
    name: item._id || 'Unknown',
    value: item.count
  })) || [];

  const colors = ['#0A4DA2', '#00AEEF', '#00C2A8', '#FF6B6B', '#FFD93D'];

  return (
    <div className="space-y-6">
      {/* Chart Type Selector */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setChartType('status')}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
            chartType === 'status'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          By Status
        </button>
        <button
          onClick={() => setChartType('category')}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
            chartType === 'category'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          By Category
        </button>
        <button
          onClick={() => setChartType('submission')}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
            chartType === 'submission'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Anonymous vs Named
        </button>
        <button
          onClick={() => setChartType('trend')}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
            chartType === 'trend'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          7-Day Trend
        </button>
      </div>

      {/* Chart Display */}
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
        {chartType === 'status' && statusData.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-6">Status Distribution</h3>
            <div className="space-y-3">
              {statusData.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700">{item.name}</span>
                    <span className="text-sm font-bold text-slate-800">{item.value}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${(item.value / Math.max(...statusData.map(d => d.value), 1)) * 100}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {chartType === 'category' && categoryData.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-6">Top Categories</h3>
            <div className="space-y-3">
              {categoryData.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700">{item.name}</span>
                    <span className="text-sm font-bold text-slate-800">{item.value}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-cyan-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${(item.value / Math.max(...categoryData.map(d => d.value), 1)) * 100}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {chartType === 'submission' && submissionData.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-6">Submission Type</h3>
            <div className="space-y-3">
              {submissionData.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700">
                      {item.name === 'Anonymous' ? '🔒 Anonymous' : '👤 Named'}
                    </span>
                    <span className="text-sm font-bold text-slate-800">{item.value}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        item.name === 'Anonymous' ? 'bg-slate-500' : 'bg-indigo-600'
                      }`}
                      style={{
                        width: `${(item.value / Math.max(...submissionData.map(d => d.value), 1)) * 100}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {chartType === 'trend' && dayData.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-6">7-Day Trend</h3>
            <div className="flex items-end gap-2 h-48">
              {dayData.map((item, idx) => {
                const maxCount = Math.max(...dayData.map(d => d.count), 1);
                const height = (item.count / maxCount) * 100;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center">
                    <div className="w-full bg-green-600 rounded-t transition-all hover:bg-green-700" style={{ height: `${height}%`, minHeight: '20px' }} />
                    <span className="text-xs text-slate-600 mt-2 text-center whitespace-nowrap">
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {((chartType === 'status' && !statusData.length) ||
          (chartType === 'category' && !categoryData.length) ||
          (chartType === 'submission' && !submissionData.length) ||
          (chartType === 'trend' && !dayData.length)) && (
          <p className="text-slate-500 text-center">No data available for this chart</p>
        )}
      </div>
    </div>
  );
}

export default DashboardCharts;
