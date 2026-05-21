import React from 'react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="text-gray-300 mt-20 border-t"
      style={{
        backgroundColor: '#082E5C',
        borderColor: 'rgba(0, 174, 239, 0.15)',
      }}
    >
      {/* Top Accent Line */}
      <div className="h-[2px] bg-gradient-to-r from-[#0A4DA2] via-[#00AEEF] to-[#00C2A8]" />

      <div className="max-w-[960px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center p-1">
                <img src="/src/img/slt2.png" alt="SLT" className="max-h-full" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-tight">
                SLT <span style={{ color: '#00AEEF' }}>Mobitel</span>
              </h3>
            </div>
            <p className="text-xs text-blue-200/70 leading-relaxed max-w-xs">
              Confidential reporting platform ensuring transparency, integrity, and protection for all internal stakeholders.
            </p>
          </div>

          {/* Security Info */}
          <div className="space-y-2">
            <h4 className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: '#00AEEF' }}>
              Security &amp; Privacy
            </h4>
            <ul className="space-y-1.5 text-xs text-blue-200/60">
              <li>End-to-End Encryption</li>
              <li>Anonymous Reporting</li>
              <li>No-Retaliation Policy</li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-2">
            <h4 className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: '#00AEEF' }}>
              Support
            </h4>
            <p className="text-xs text-blue-200/60 leading-relaxed">
              For assistance regarding submissions or system access.
            </p>
            <a
              href="mailto:support@sltmobitel.com"
              className="inline-block text-xs font-medium py-1.5 px-3.5 rounded-md transition-all duration-200"
              style={{ color: '#00AEEF', border: '1px solid rgba(0,174,239,0.35)', backgroundColor: 'rgba(0,174,239,0.06)' }}
            >
              support@sltmobitel.com
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-8 pt-5 flex flex-col sm:flex-row justify-between items-center gap-2"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="text-[10px]" style={{ color: '#7EAFC8' }}>
            &copy; {currentYear} SLT Mobitel PLC. All rights reserved.
          </p>
          <div className="flex gap-5 text-[9px] uppercase tracking-widest font-semibold" style={{ color: '#7EAFC8' }}>
            <span style={{ color: '#7EAFC8' }}>Internal Use Only</span>
            <span style={{ color: '#00AEEF', opacity: 0.7 }}>Protected System</span>
          </div>
        </div>

      </div>
    </footer>
  )
}
