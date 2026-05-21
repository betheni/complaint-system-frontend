import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

function TrackComplaint() {
  const { crn } = useParams();
  const navigate = useNavigate();
  
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!crn) {
      setError('CRN is required');
      setLoading(false);
      return;
    }
    
    fetchComplaint();
  }, [crn]);

  const fetchComplaint = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Trim CRN and call API
      const trimmedCrn = crn.trim().toUpperCase();
      
      console.log('🔍 Tracking complaint with CRN:', trimmedCrn);
      const apiUrl = `http://localhost:5000/api/complaints/track/${trimmedCrn}`;
      console.log('📡 API URL:', apiUrl);
      
      const response = await fetch(apiUrl, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log('✓ Response status:', response.status);
      console.log('✓ Response ok:', response.ok);
      
      // Get response text first to check if it's HTML or JSON
      const responseText = await response.text();
      
      if (responseText.includes('<!DOCTYPE') || responseText.includes('<html')) {
        console.error('❌ Server returned HTML instead of JSON');
        console.error('This usually means:');
        console.error('1. Server needs to be restarted');
        console.error('2. Route not found');
        console.error('3. Server crashed');
        setError('Server connection issue. Please restart the server and try again.');
        setLoading(false);
        return;
      }

      // Try to parse JSON
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseErr) {
        console.error('❌ Failed to parse response as JSON');
        console.error('Response text:', responseText.substring(0, 200));
        setError('Server returned invalid response. Please restart the server.');
        setLoading(false);
        return;
      }

      if (!response.ok) {
        const errorMsg = data?.message || 'Failed to fetch complaint details';
        console.warn('⚠️ Error response:', errorMsg);
        throw new Error(errorMsg);
      }

      if (data.success && data.data) {
        console.log('✅ Complaint found:', data.data.crn);
        setComplaint(data.data);
      } else {
        console.warn('⚠️ No data in response');
        throw new Error(data.message || 'Complaint not found');
      }
    } catch (err) {
      console.error('❌ Track complaint error:', err.message);
      setError(err.message || 'An error occurred while tracking your complaint');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleTryAgain = () => {
    setComplaint(null);
    setError(null);
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-12">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <LoadingSpinner message="Searching for your complaint..." />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
        <div className="max-w-xl mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-slate-200">
            {/* Not Found Icon */}
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>

            {/* Error Message */}
            <h2 className="text-2xl font-black text-slate-800 mb-2">
              Complaint Not Found
            </h2>
            <p className="text-slate-600 mb-2">
              {error}
            </p>
            <p className="text-sm text-slate-500 mb-6">
              Please verify the CRN and try again. The format should be: <span className="font-mono font-bold text-slate-700">IAU-YYYY-NNNNNN</span>
            </p>

            {/* Buttons */}
            <div className="flex gap-3 flex-col sm:flex-row">
              <button
                onClick={handleTryAgain}
                className="flex-1 px-6 py-3 bg-slate-100 text-slate-800 rounded-xl font-bold hover:bg-slate-200 transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={handleBackToHome}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="min-h-screen bg-white py-12">
        <div className="max-w-xl mx-auto px-6 text-center">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-slate-800 mb-4">
              Tracking Complaint
            </h2>
            <p className="text-lg text-slate-600">
              Please enter a valid CRN to track your complaint.
            </p>
          </div>
          <button
            onClick={handleBackToHome}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Helper function to get status badge styling
  const getStatusBadgeClass = (status) => {
    const classes = {
      'Submitted': 'bg-blue-50 text-blue-700 border border-blue-200',
      'Under Review': 'bg-amber-50 text-amber-700 border border-amber-200',
      'Investigation': 'bg-purple-50 text-purple-700 border border-purple-200',
      'Closed': 'bg-emerald-50 text-emerald-700 border border-emerald-200'
    };
    return classes[status] || 'bg-slate-50 text-slate-700 border border-slate-200';
  };

  // Helper function to get status color for progress
  const getStatusColor = (status) => {
    const colors = {
      'Submitted': 'bg-blue-500',
      'Under Review': 'bg-amber-500',
      'Investigation': 'bg-purple-500',
      'Closed': 'bg-emerald-500'
    };
    return colors[status] || 'bg-slate-500';
  };

  // Timeline steps
  const timelineSteps = [
    { label: 'Submitted', completed: true },
    { label: 'Under Review', completed: ['Under Review', 'Investigation', 'Closed'].includes(complaint.status) },
    { label: 'Investigation', completed: ['Investigation', 'Closed'].includes(complaint.status) },
    { label: 'Closed', completed: complaint.status === 'Closed' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleBackToHome}
            className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>
          <h1 className="text-4xl font-black text-slate-800">
            Complaint Tracking
          </h1>
          <p className="text-slate-600 text-lg mt-2">
            CRN: <span className="font-mono font-bold text-blue-600">{complaint.crn}</span>
          </p>
        </div>

        {/* ====== SECTION 1: SUMMARY ====== */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status Badge */}
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">Current Status</p>
              <div className={`inline-block px-4 py-2 rounded-lg font-bold text-center ${getStatusBadgeClass(complaint.status)}`}>
                {complaint.status}
              </div>
            </div>

            {/* Category */}
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">Category</p>
              <p className="text-lg font-semibold text-slate-800">{complaint.complaintCategory}</p>
            </div>

            {/* Submission Type */}
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">Submission Type</p>
              <p className="text-lg font-semibold text-slate-800">
                {complaint.submissionType === 'Anonymous' ? '🔒 Anonymous' : '👤 Named'}
              </p>
            </div>

            {/* Submitted Date */}
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">Submitted On</p>
              <p className="text-lg font-semibold text-slate-800">
                {new Date(complaint.submittedAt).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>

        {/* ====== SECTION 2: COMPLAINT DETAILS ====== */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-6">
          <h2 className="text-2xl font-black text-slate-800 mb-6">Complaint Details</h2>
          
          <div className="space-y-6">
            {/* Description */}
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">Description</p>
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <p className="text-slate-700 leading-relaxed">
                  {complaint.description}
                </p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Location */}
              <div>
                <p className="text-sm font-medium text-slate-600 mb-2">📍 Location</p>
                <p className="text-slate-800 font-medium">{complaint.location}</p>
              </div>

              {/* Date of Incident */}
              <div>
                <p className="text-sm font-medium text-slate-600 mb-2">📅 Date of Incident</p>
                <p className="text-slate-800 font-medium">
                  {new Date(complaint.dateOfIncident).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>

              {/* Frequency */}
              <div>
                <p className="text-sm font-medium text-slate-600 mb-2">🔄 Frequency</p>
                <p className="text-slate-800 font-medium">{complaint.frequency}</p>
              </div>

              {/* Last Updated */}
              <div>
                <p className="text-sm font-medium text-slate-600 mb-2">⏰ Last Updated</p>
                <p className="text-slate-800 font-medium">
                  {new Date(complaint.updatedAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ====== SECTION 3: PROGRESS TIMELINE ====== */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-6">
          <h2 className="text-2xl font-black text-slate-800 mb-8">Progress Timeline</h2>
          
          <div className="space-y-6">
            {timelineSteps.map((step, index) => (
              <div key={index} className="flex items-start gap-6">
                {/* Timeline Circle */}
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white ${step.completed ? getStatusColor(complaint.status) : 'bg-slate-300'}`}>
                    {step.completed ? (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </div>
                  {index < timelineSteps.length - 1 && (
                    <div className={`w-1 h-12 mt-2 ${step.completed ? getStatusColor(complaint.status) : 'bg-slate-300'}`}></div>
                  )}
                </div>

                {/* Step Label */}
                <div className="pt-3">
                  <p className={`text-lg font-bold ${step.completed ? 'text-slate-800' : 'text-slate-500'}`}>
                    {step.label}
                  </p>
                  <p className={`text-sm ${step.completed ? 'text-slate-600' : 'text-slate-400'}`}>
                    {step.completed ? 'Completed' : 'Pending'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ====== SECTION 4: ACTION BUTTONS ====== */}
        <div className="flex gap-3 flex-col sm:flex-row">
          <button
            onClick={handleBackToHome}
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Back to Home
          </button>
          <button
            onClick={() => window.location.reload()}
            className="flex-1 px-6 py-3 bg-slate-200 text-slate-800 rounded-xl font-bold hover:bg-slate-300 transition-colors"
          >
            Refresh Status
          </button>
        </div>

      </div>
    </div>
  );
}

export default TrackComplaint;