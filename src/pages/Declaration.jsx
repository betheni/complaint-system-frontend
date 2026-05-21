import React from 'react'

export default function Declaration({ formData, setFormData }) {
  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target
    setFormData(prev => ({ ...prev, [name]: checked }))
  }

  return (
    <div className="stage-5-bg page-wrapper animate-fade-in relative">
      <div className="mx-auto w-full max-w-[780px]">
        <div className="form-container space-y-6 animate-slt-gradient-shift">

          <div>
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-1">Review &amp; Declaration</h2>
            <p className="text-xs font-medium" style={{ color: '#7EAFC8' }}>Step 5 of 6 — Review and accept the terms before submission</p>
          </div>

          {/* Terms & Conditions */}
          <div className="border-2 rounded-xl overflow-hidden" style={{ borderColor: '#C3D9F0' }}>
            <div className="px-5 py-3 border-b" style={{ backgroundColor: 'rgba(10,77,162,0.04)', borderColor: '#C3D9F0' }}>
              <h3 className="font-bold text-sm text-[#1E3A5F]">Terms &amp; Conditions</h3>
            </div>
            <div className="p-5">
              <div className="text-xs leading-relaxed text-[#2E4D6B] space-y-2.5">
                <p className="font-semibold text-sm text-[#1E3A5F]">By submitting this complaint, I confirm that:</p>
                <ul className="space-y-1.5 list-none pl-4" style={{ borderLeft: '3px solid #0A4DA2' }}>
                  <li className="flex gap-2"><span className="font-bold text-[#0A4DA2]">1.</span> <span>All information provided is true and complete to the best of my knowledge.</span></li>
                  <li className="flex gap-2"><span className="font-bold text-[#0A4DA2]">2.</span> <span>False information may result in disciplinary action.</span></li>
                  <li className="flex gap-2"><span className="font-bold text-[#0A4DA2]">3.</span> <span>I have not fabricated any evidence or witness statements.</span></li>
                  <li className="flex gap-2"><span className="font-bold text-[#0A4DA2]">4.</span> <span>I authorize SLT Mobitel to investigate this complaint thoroughly.</span></li>
                  <li className="flex gap-2"><span className="font-bold text-[#0A4DA2]">5.</span> <span>I will cooperate fully with the investigation and keep the matter confidential.</span></li>
                </ul>
              </div>

              <label className={`mt-4 flex items-start p-4 rounded-lg cursor-pointer border-2 transition-all duration-200 ${
                formData.agreedToTerms
                  ? 'border-[#0A4DA2] bg-[#EEF2F9]'
                  : 'border-[#C3D9F0] hover:border-[#8BB9E0]'
              }`}>
                <input
                  type="checkbox"
                  name="agreedToTerms"
                  checked={formData.agreedToTerms || false}
                  onChange={handleCheckboxChange}
                  className="w-5 h-5 mt-0.5"
                  style={{ accentColor: '#0A4DA2' }}
                />
                <div className="ml-3">
                  <span className="text-xs font-semibold text-[#1E3A5F] block">
                    I have read and agree to the terms and conditions above
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Confidentiality */}
          <div className="border-2 rounded-xl overflow-hidden" style={{ borderColor: '#C3D9F0' }}>
            <div className="px-5 py-3 border-b" style={{ backgroundColor: 'rgba(0,174,239,0.04)', borderColor: '#C3D9F0' }}>
              <h3 className="font-bold text-sm text-[#1E3A5F]">Confidentiality &amp; Privacy</h3>
            </div>
            <div className="p-5">
              <div className="text-xs leading-relaxed text-[#2E4D6B] space-y-2.5">
                <p className="font-semibold text-sm text-[#1E3A5F]">I understand that:</p>
                <ul className="space-y-1.5 list-none pl-4" style={{ borderLeft: '3px solid #00AEEF' }}>
                  <li className="flex gap-2"><span className="font-bold" style={{ color: '#00AEEF' }}>&#10003;</span> <span>My complaint and identity will be treated with strict confidentiality.</span></li>
                  <li className="flex gap-2"><span className="font-bold" style={{ color: '#00AEEF' }}>&#10003;</span> <span>Only authorized personnel (HR, Legal, Compliance) will have access.</span></li>
                  <li className="flex gap-2"><span className="font-bold" style={{ color: '#00AEEF' }}>&#10003;</span> <span>SLT Mobitel will not tolerate retaliation against good-faith complaints.</span></li>
                </ul>
              </div>

              <label className={`mt-4 flex items-start p-4 rounded-lg cursor-pointer border-2 transition-all duration-200 ${
                formData.understoodConfidentiality
                  ? 'border-[#00AEEF] bg-[#E8F5FD]'
                  : 'border-[#C3D9F0] hover:border-[#8BB9E0]'
              }`}>
                <input
                  type="checkbox"
                  name="understoodConfidentiality"
                  checked={formData.understoodConfidentiality || false}
                  onChange={handleCheckboxChange}
                  className="w-5 h-5 mt-0.5"
                  style={{ accentColor: '#00AEEF' }}
                />
                <div className="ml-3">
                  <span className="text-xs font-semibold text-[#1E3A5F] block">
                    I understand and accept the confidentiality terms
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* CAPTCHA */}
          <div className={`p-5 rounded-lg border-2 transition-all cursor-pointer ${
            formData.captchaVerified
              ? 'border-[#0A4DA2] bg-[#EEF2F9]'
              : 'border-[#C3D9F0] hover:border-[#8BB9E0]'
          }`}>
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="captchaVerified"
                  checked={formData.captchaVerified || false}
                  onChange={handleCheckboxChange}
                  className="w-6 h-6"
                  style={{ accentColor: '#0A4DA2' }}
                />
                <span className="ml-3 font-bold text-sm text-[#1E3A5F]">I'm not a robot</span>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold" style={{ color: '#7EAFC8' }}>reCAPTCHA</p>
                <p className="text-[9px]" style={{ color: '#9DB8CF' }}>Privacy - Terms</p>
              </div>
            </label>
          </div>

        </div>
      </div>
    </div>
  )
}
