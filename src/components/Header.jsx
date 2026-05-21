import React from 'react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm transition-all duration-200">
      {/* Top Brand Accent Line — SLT colors only */}
      <div className="h-[2px] bg-gradient-to-r from-[#0A4DA2] via-[#00AEEF] to-[#00C2A8]" />

      <div className="mx-auto px-6 py-4 flex items-center justify-between" style={{ maxWidth: '960px' }}>
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <img
            src="/src/img/slt2.png"
            alt="SLT Mobitel"
            className="h-10 w-auto object-contain"
          />
          <div className="hidden sm:block border-l pl-3" style={{ borderColor: '#C3D9F0' }}>
            <h1 className="text-base font-bold text-[#1E3A5F] leading-tight">Internal Affairs Unit</h1>
            <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: '#0A4DA2' }}>Secure Reporting Portal</p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex flex-col items-end gap-1">
          <div
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all duration-200"
            style={{ backgroundColor: 'rgba(0,174,239,0.08)', border: '1px solid rgba(0,174,239,0.25)' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: '#00AEEF' }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: '#00AEEF' }} />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-tight" style={{ color: '#0A4DA2' }}>
              Secure &amp; Encrypted
            </span>
          </div>
          <p className="text-[10px] font-medium tracking-wide" style={{ color: '#7EAFC8' }}>v1.0.5-Stable</p>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, #C3D9F0 40%, #C3D9F0 60%, transparent)' }} />
    </header>
  )
}
