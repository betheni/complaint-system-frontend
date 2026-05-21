import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

function UnifiedLogin() {
  const navigate = useNavigate();
  const { login, loading } = useAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    if (!email.trim()) return setLocalError('Email is required');
    if (!password) return setLocalError('Password is required');

    const result = await login(email.trim(), password);

    if (!result.success) {
      return setLocalError(result.error || 'Login failed');
    }

    const userRole = result.data.user?.role || 'User';

    if (
      userRole === 'Admin' ||
      userRole === 'Moderator' ||
      userRole === 'Reviewer'
    ) {
      navigate('/admin/dashboard', { replace: true });
    } else {
      navigate('/', { replace: true });
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 animate-slt-gradient-shift"
      style={{
        background:
          'linear-gradient(160deg, #EEF6FF 0%, #E3F2FD 16%, #D7E8FA 33%, #CCDEEF 50%, #C2D5E5 66%, #B7CCDC 83%, #ADC3D2 100%)',
        backgroundSize: '400% 400%',
      }}
    >

      {/* 🔵 SINGLE CENTER LOGIN CARD */}
      <div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10"
        style={{ border: '1px solid #C3D9F0' }}
      >

        {/* Logo */}
        <div className="flex items-center gap-3 mb-8 justify-center">
          <img
            src="/src/img/slt2.png"
            alt="SLT Mobitel"
            className="h-10 w-auto object-contain"
          />
          <div className="h-8 w-px" style={{ backgroundColor: '#C3D9F0' }} />
          <p
            className="text-[10px] font-bold uppercase tracking-[0.15em]"
            style={{ color: '#0A4DA2' }}
          >
            Internal Affairs Unit
          </p>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-extrabold text-center text-[#1E3A5F] mb-1">
          Admin Login
        </h1>

        <p className="text-xs text-center font-medium mb-8" style={{ color: '#7EAFC8' }}>
          Complaint Management System
        </p>

        {/* Error */}
        {localError && (
          <div
            className="mb-5 px-4 py-3 rounded-lg"
            style={{
              backgroundColor: '#FFF4F4',
              border: '1px solid #FCA5A5'
            }}
          >
            <p className="text-sm text-red-700">{localError}</p>
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-[10px] font-bold text-[#1E3A5F] uppercase tracking-[0.15em] mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl border-2 text-sm font-medium outline-none"
              style={{ borderColor: '#C3D9F0' }}
              disabled={loading}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-[10px] font-bold text-[#1E3A5F] uppercase tracking-[0.15em] mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-xl border-2 text-sm font-medium outline-none"
              style={{ borderColor: '#C3D9F0' }}
              disabled={loading}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !email || !password}
            className="w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all"
            style={{
              background:
                loading || !email || !password
                  ? '#93C5FD'
                  : 'linear-gradient(135deg, #0A4DA2, #1A6ABC)',
              opacity: loading || !email || !password ? 0.6 : 1,
              cursor:
                loading || !email || !password ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Authenticating…' : 'Secure Sign In'}
          </button>

        </form>
      </div>
    </div>
  );
}

export default UnifiedLogin;