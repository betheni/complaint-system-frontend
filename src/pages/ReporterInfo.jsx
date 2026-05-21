import React from 'react'

export default function ReporterInfo({ formData, setFormData }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCategoryChange = (e) => {
    const { value } = e.target
    setFormData(prev => ({ ...prev, reporterCategory: value }))
  }

  const getFieldClass = () => {
    return 'w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 outline-none text-sm font-medium bg-white focus:ring-4'
  }

  const isNamed = formData.submissionType === 'Named'

  return (
    <div className="stage-1-bg page-wrapper animate-fade-in relative">
       <div className="mx-auto w-full" style={{ maxWidth: '800px' }}>
         <div className="form-container space-y-7 animate-slt-gradient-shift">

          <div>
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-1">Submit a Complaint</h2>
            <p className="text-xs font-medium" style={{ color: '#7EAFC8' }}>Step 1 of 6 — Select your submission type and provide contact details</p>
          </div>

          {/* Submission Type */}
          <div className="space-y-3">
            <label className="form-label">Submission Type</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Named */}
              <label
                className={`flex items-start p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  isNamed
                    ? 'border-[#0A4DA2] bg-[#EEF2F9] shadow-sm'
                    : 'border-[#C3D9F0] bg-white hover:border-[#8BB9E0]'
                }`}
              >
                <input
                  type="radio"
                  name="submissionType"
                  value="Named"
                  checked={isNamed}
                  onChange={handleChange}
                  className="w-5 h-5 mt-0.5"
                  style={{ accentColor: '#0A4DA2' }}
                />
                <div className="ml-3">
                  <span className={`block text-sm font-bold transition-colors ${isNamed ? 'text-[#0A4DA2]' : 'text-[#1E3A5F]'}`}>
                    Named Complaint
                  </span>
                  <span className="block text-[11px] mt-1 leading-relaxed font-medium" style={{ color: '#7EAFC8' }}>
                    Your identity will be shared with the investigation committee only.
                  </span>
                </div>
              </label>

              {/* Anonymous */}
              <label
                className={`flex items-start p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  !isNamed
                    ? 'border-[#00C2A8] bg-[#E8FAF6] shadow-sm'
                    : 'border-[#C3D9F0] bg-white hover:border-[#8BB9E0]'
                }`}
              >
                <input
                  type="radio"
                  name="submissionType"
                  value="Anonymous"
                  checked={!isNamed}
                  onChange={handleChange}
                  className="w-5 h-5 mt-0.5"
                  style={{ accentColor: '#00C2A8' }}
                />
                <div className="ml-3">
                  <span className={`block text-sm font-bold transition-colors ${!isNamed ? 'text-[#009E8A]' : 'text-[#1E3A5F]'}`}>
                    Anonymous Complaint
                  </span>
                  <span className="block text-[11px] mt-1 leading-relaxed font-medium" style={{ color: '#7EAFC8' }}>
                    Total privacy. Your identity will not be recorded in our systems.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Named fields */}
          {isNamed && (
            <div className="space-y-5 animate-slide-down p-6 rounded-xl border" style={{ backgroundColor: '#F4F8FC', borderColor: '#C3D9F0' }}>
              <div className="space-y-3">
                <label className="form-label">Full Name</label>
                <input type="text" name="reporterName" value={formData.reporterName} onChange={handleChange} placeholder="Enter your full name" className={`${getFieldClass()} border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-[#0A4DA2]/10`} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <label className="form-label">Email Address</label>
                  <input type="email" name="reporterEmail" value={formData.reporterEmail} onChange={handleChange} placeholder="your.email@example.com" className={`${getFieldClass()} border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-[#0A4DA2]/10`} />
                </div>
                <div className="space-y-3">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" name="reporterPhone" value={formData.reporterPhone} onChange={handleChange} placeholder="+94 XX XXX XXXX" className={`${getFieldClass()} border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-[#0A4DA2]/10`} />
                </div>
              </div>
            </div>
          )}

          {/* Reporter Category */}
          <div className="space-y-3">
            <label className="form-label">Reporter Category</label>
            <select
              name="reporterCategory"
              value={formData.reporterCategory}
              onChange={handleCategoryChange}
              className={getFieldClass() + ' border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-[#0A4DA2]/10'}
            >
              <option value="">Select your association with SLT Mobitel</option>
              <option value="Employee">Permanent Employee</option>
              <option value="Contractor">Contractor / Outsourced</option>
              <option value="Customer">Valued Customer</option>
              <option value="Vendor">Business Partner / Vendor</option>
              <option value="Other">Other Stakeholder</option>
            </select>
          </div>

        </div>
      </div>
    </div>
  )
}
