import React from 'react'

export default function SubjectInfo({ formData, setFormData }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (e) => {
    const { checked } = e.target
    setFormData(prev => ({ ...prev, involvesSeniorManagement: checked }))
  }

  return (
    <div className="stage-3-bg page-wrapper animate-fade-in relative">
       <div className="mx-auto w-full" style={{ maxWidth: '800px' }}>
         <div className="form-container space-y-7 animate-slt-gradient-shift">

          <div>
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-1">Subject Information</h2>
            <p className="text-xs font-medium" style={{ color: '#7EAFC8' }}>Step 3 of 6 — Identify the person or area involved in your complaint</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-3">
              <label className="form-label">Name of Person / Subject</label>
              <input type="text" name="subjectName" value={formData.subjectName} onChange={handleChange} placeholder="Enter person's name or area" className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 outline-none text-sm font-medium bg-white border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-4 focus:ring-[#0A4DA2]/10" />
            </div>

            <div className="space-y-3">
              <label className="form-label">Department / Division</label>
              <input type="text" name="subjectDepartment" value={formData.subjectDepartment} onChange={handleChange} placeholder="e.g., IT, HR, Finance" className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 outline-none text-sm font-medium bg-white border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-4 focus:ring-[#0A4DA2]/10" />
            </div>
          </div>

          <div
            className={`p-5 rounded-xl border-2 transition-all duration-200 ${
              formData.involvesSeniorManagement
                ? 'border-[#0A4DA2] bg-[#EEF2F9] shadow-sm'
                : 'border-[#C3D9F0] bg-white hover:border-[#8BB9E0]'
            }`}
          >
            <label className="flex items-start cursor-pointer group">
              <input
                type="checkbox"
                checked={formData.involvesSeniorManagement}
                onChange={handleCheckboxChange}
                className="w-5 h-5 mt-0.5"
                style={{ accentColor: '#0A4DA2' }}
              />
              <div className="ml-3">
                <span className={`font-bold block text-sm ${formData.involvesSeniorManagement ? 'text-[#0A4DA2]' : 'text-[#1E3A5F]'}`}>
                  Involves Senior Management or Executive Level
                </span>
                <p className="text-[11px] mt-1.5 leading-relaxed font-medium" style={{ color: '#7EAFC8' }}>
                  Check this box if the complaint involves high-level personnel to ensure appropriate priority routing.
                </p>
              </div>
            </label>
          </div>

          {formData.involvesSeniorManagement && (
            <div className="space-y-3 animate-slide-down p-6 rounded-xl border" style={{ backgroundColor: '#F4F8FC', borderColor: '#C3D9F0' }}>
              <label className="form-label">Names of Senior Management Involved</label>
              <textarea
                name="seniorManagementInfo"
                value={formData.seniorManagementInfo || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, seniorManagementInfo: e.target.value }))}
                rows="4"
                placeholder="List the names of senior management involved..."
                className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 outline-none text-sm font-medium bg-white border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-4 focus:ring-[#0A4DA2]/10 resize-none"
              />
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
