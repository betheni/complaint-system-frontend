import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const [crnInput, setCrnInput] = useState('');
  const [crnError, setCrnError] = useState('');
  const navigate = useNavigate();

  const handleCrnChange = (e) => {
    const value = e.target.value.toUpperCase();
    setCrnInput(value);
    setCrnError('');
  };

  const handleTrackComplaint = () => {
    const crn = crnInput.trim();

    // Validate CRN format
    if (!crn) {
      setCrnError('Please enter a CRN');
      return;
    }

    if (!crn.match(/^IAU-\d{4}-\d{6}$/)) {
      setCrnError('Invalid CRN format. Expected: IAU-YYYY-NNNNNN (e.g., IAU-2026-123456)');
      return;
    }

    // Navigate to tracking page
    navigate(`/track-complaint/${crn}`);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleTrackComplaint();
    }
  };

  return (
    <div className="min-h-screen flex flex-col animate-slt-gradient-shift">

      {/* Header */}
      <header className="bg-white bg-opacity-95 shadow-sm border-b" style={{ borderColor: '#C3D9F0' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/src/img/slt2.png" alt="SLT Mobitel" className="h-12 w-auto object-contain" />
            <div className="h-8 w-px" style={{ backgroundColor: '#C3D9F0' }} />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: '#0A4DA2' }}>Internal Affairs Unit</p>
              <p className="text-xs font-medium" style={{ color: '#7EAFC8' }}>Complaint Management</p>
            </div>
          </div>
          <p className="text-xs font-semibold text-slate-600">SLT Mobitel</p>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-6xl"> 

          {/* Hero */}
          <div className="text-center mb-8 animate-fade-in"> 
            <h1 className="text-4xl md:text-5xl font-black text-[#1E3A5F] mb-3 leading-tight">
              SLT Mobitel Complaint & Service Management Portal
            </h1>
            <p className="text-base md:text-lg font-semibold text-slate-600 mb-1">
              Your Voice Matters
            </p>
            <p className="text-sm text-slate-500 max-w-xl mx-auto">
              Report concerns securely and anonymously. Track your complaints in real-time.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6"> {/* ⬅️ BIGGER GAP */}

            {/* Submit */}
            <div className="group rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border p-10"> {/* ⬅️ BIGGER CARD */}
              <a href="/complaint-form" className="block text-center">
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E8F0FA' }}>
                    <svg className="w-10 h-10" style={{ color: '#0A4DA2' }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 2h18v20H3z" />
                    </svg>
                  </div>
                </div>

                <h2 className="text-2xl font-black text-slate-800 mb-2 group-hover:text-[#0A4DA2]">
                  Submit a Complaint
                </h2>

                <p className="text-sm text-slate-600 mb-4">
                  Report service issues, billing concerns, or feedback
                </p>

                <span className="text-[#0A4DA2] font-bold text-sm">Get Started →</span>
              </a>
            </div>

            {/* Track */}
            <div className="group rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border p-10"> {/* ⬅️ BIGGER */}
              <div className="text-center">

                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: '#EEFEFF' }}>
                    <svg className="w-10 h-10" style={{ color: '#00AEEF' }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5z" />
                    </svg>
                  </div>
                </div>

                <h2 className="text-2xl font-black text-slate-800 mb-3 group-hover:text-[#00AEEF]">
                  Track Complaint
                </h2>

                <p className="text-sm text-slate-600 mb-5">
                  Enter your CRN to check status
                </p>

                {/* CRN Input */}
                <input
                  type="text"
                  value={crnInput}
                  onChange={handleCrnChange}
                  onKeyPress={handleKeyPress}
                  placeholder="IAU-2026-123456"
                  className={`w-full px-4 py-3 mb-2 rounded-xl border-2 transition-colors ${
                    crnError 
                      ? 'border-red-500 focus:border-red-600 focus:outline-none' 
                      : 'border-slate-200 focus:border-[#00AEEF] focus:outline-none'
                  }`}
                />

                {/* Error Message */}
                {crnError && (
                  <p className="text-xs text-red-600 font-medium mb-3 text-left">
                    ⚠️ {crnError}
                  </p>
                )}

                {/* Hint Text */}
                {!crnError && (
                  <p className="text-xs text-slate-500 mb-3 text-left">
                    Format: IAU-YYYY-NNNNNN
                  </p>
                )}

                <button
                  onClick={handleTrackComplaint}
                  className="w-full py-3 bg-[#0A4DA2] text-white rounded-xl font-bold hover:bg-[#072F6B] transition-colors active:scale-95"
                >
                  Track Status
                </button>

              </div>
            </div>

            {/* Admin */}
            <div className="group rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border p-10"> {/* ⬅️ BIGGER */}
              <a href="/login" className="block text-center">

                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: '#DCF1FD' }}>
                    <svg className="w-10 h-10" style={{ color: '#00C2A8' }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12a3 3 0 100-6z" />
                    </svg>
                  </div>
                </div>

                <h2 className="text-2xl font-black text-slate-800 mb-2 group-hover:text-[#00C2A8]">
                  Administrator Login
                </h2>

                <p className="text-sm text-slate-600 mb-4">
                  Access dashboard & manage complaints
                </p>

                <span className="text-[#00C2A8] font-bold text-sm">Sign In →</span>
              </a>
            </div>

          </div>

          {/* Info */}
          <div className="bg-white rounded-3xl p-6 border" style={{ borderColor: '#C3D9F0' }}> {/* ⬅️ REDUCED SIZE */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xl font-black text-[#0A4DA2]">Secure</p>
                <p className="text-sm text-slate-600">Protected system</p>
              </div>
              <div>
                <p className="text-xl font-black text-[#00AEEF]">Real-time</p>
                <p className="text-sm text-slate-600">Live tracking</p>
              </div>
              <div>
                <p className="text-xl font-black text-[#00C2A8]">Transparent</p>
                <p className="text-sm text-slate-600">Clear updates</p>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t" style={{ borderColor: '#C3D9F0' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 text-center">
          <p className="text-xs text-slate-500">
            © 2026 SLT Mobitel | Complaint Management System
          </p>
        </div>
      </footer>

    </div>
  );
}

export default HomePage;