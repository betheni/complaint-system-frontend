import React from 'react'

export default function ComplaintDetails({ formData, setFormData }) {

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const charCount = formData.description?.length || 0
  const minChars = 250

  return (
    <div className="stage-2-bg page-wrapper animate-fade-in relative">
         <div className="mx-auto w-full" style={{ maxWidth: '800px' }}>
           <div className="form-container space-y-7 animate-slt-gradient-shift">

          <div>
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-1">
              Complaint Details
            </h2>
            <p className="text-xs font-medium" style={{ color: '#7EAFC8' }}>
              Step 2 of 6 — Provide specific information about your complaint
            </p>
          </div>

          {/* ================= CATEGORY ================= */}
          <div className="space-y-3">
            <label className="form-label">Complaint Category</label>

            <select
              name="complaintCategory"
              value={formData.complaintCategory || ''}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border-2 bg-white border-[#C3D9F0] focus:border-[#0A4DA2]"
            >
              <option value="">Select category</option>
              <option value="Misconduct">Misconduct</option>
              <option value="Harassment">Harassment</option>
              <option value="Discrimination">Discrimination</option>
              <option value="Safety">Safety Issue</option>
              <option value="Unethical">Unethical Practice</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* ================= FREQUENCY ================= */}
          <div className="space-y-3">
            <label className="form-label">Frequency</label>

            <select
              name="frequency"
              value={formData.frequency || ''}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border-2 bg-white border-[#C3D9F0] focus:border-[#0A4DA2]"
            >
              <option value="">Select frequency</option>
              <option value="Once">Once</option>
              <option value="Twice">Twice</option>
              <option value="Multiple times">Multiple times</option>
              <option value="Ongoing">Ongoing</option>
            </select>
          </div>

          {/* ================= DATE ================= */}
          <div className="space-y-3">
            <label className="form-label">Date of Incident</label>

            <input
              type="date"
              name="dateOfIncident"
              value={formData.dateOfIncident || ''}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border-2 bg-white border-[#C3D9F0] focus:border-[#0A4DA2]"
            />
          </div>

          {/* ================= LOCATION ================= */}
          <div className="space-y-3">
            <label className="form-label">Location of Incident</label>

            <input
              type="text"
              name="location"
              value={formData.location || ''}
              onChange={handleChange}
              placeholder="e.g., Office Building A, Floor 3, or Remote"
              className="w-full px-4 py-3 rounded-xl border-2 bg-white border-[#C3D9F0] focus:border-[#0A4DA2]"
            />
          </div>

          {/* ================= DESCRIPTION ================= */}
          <div className="space-y-3">
            <label className="form-label">Detailed Description</label>

            <textarea
              name="description"
              value={formData.description || ''}
              onChange={handleChange}
              rows="8"
              maxLength="5000"
              placeholder="Describe the incident in detail..."
              className="w-full px-4 py-3 rounded-xl border-2 bg-white border-[#C3D9F0] focus:border-[#0A4DA2] resize-none"
            />

            <div className="flex justify-end">
              <p style={{ color: charCount < minChars ? '#7EAFC8' : '#059669' }}>
                {charCount}/5000 characters
              </p>
            </div>
          </div>

          {/* ================= AWARENESS SOURCE ================= */}
          <div className="space-y-3">
            <label className="form-label">How did you become aware of this?</label>

            <select
              name="awarenessSource"
              value={formData.awarenessSource || ''}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border-2 bg-white border-[#C3D9F0] focus:border-[#0A4DA2]"
            >
              <option value="">Select awareness source</option>
              <option value="Direct Observation">Direct Observation</option>
              <option value="Informed by Others">Informed by Others</option>
              <option value="Internal Report">Internal Report</option>
              <option value="Media">Media/Public Source</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* ================= PREVIOUSLY REPORTED ================= */}
          <div className="space-y-3">
            <label className="form-label">Has this been previously reported?</label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Yes', 'No'].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                    formData.previouslyReported === option
                      ? 'border-[#0A4DA2] bg-[#EEF2F9] shadow-sm'
                      : 'border-[#C3D9F0] bg-white hover:border-[#8BB9E0]'
                  }`}
                >
                  <input
                    type="radio"
                    name="previouslyReported"
                    value={option}
                    checked={formData.previouslyReported === option}
                    onChange={handleChange}
                    className="w-5 h-5"
                    style={{ accentColor: '#0A4DA2' }}
                  />
                  <span className={`ml-3 font-bold text-sm ${formData.previouslyReported === option ? 'text-[#0A4DA2]' : 'text-[#1E3A5F]'}`}>
                    {option}
                  </span>
                </label>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}