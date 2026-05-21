import React, { useState } from 'react'

export default function SupportingEvidence({ formData, setFormData }) {
  const [dragActive, setDragActive] = useState(false)

  const handleEvidenceChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const processFiles = (files) => {
    const maxSize = 10 * 1024 * 1024
    const validTypes = ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.txt', '.mp4', '.mov']
    const currentFiles = formData.evidenceFiles || []

    if (currentFiles.length + files.length > 5) {
      alert('You can only upload a maximum of 5 files.')
      return
    }

    const newFiles = Array.from(files).filter(file => {
      const fileExtension = '.' + file.name.split('.').pop().toLowerCase()
      return validTypes.includes(fileExtension) && file.size <= maxSize
    })

    setFormData(prev => ({
      ...prev,
      evidenceFiles: [...currentFiles, ...newFiles]
    }))
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) processFiles(e.target.files)
  }

  const removeFile = (index) => {
    setFormData(prev => ({
      ...prev,
      evidenceFiles: prev.evidenceFiles.filter((_, i) => i !== index)
    }))
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type === 'dragenter' || e.type === 'dragover')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files) processFiles(e.dataTransfer.files)
  }

  return (
    <div className="stage-4-bg page-wrapper animate-fade-in relative">
       <div className="mx-auto w-full" style={{ maxWidth: '800px' }}>
         <div className="form-container space-y-7 animate-slt-gradient-shift">

          <div>
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-1">Supporting Evidence</h2>
            <p className="text-xs font-medium" style={{ color: '#7EAFC8' }}>Step 4 of 6 — Provide documentation and witness details to support your claim</p>
          </div>

          {/* Evidence Available */}
          <div className="space-y-3">
            <label className="form-label">Do you have evidence to upload?</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Yes', 'No'].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                    formData.evidenceAvailable === option
                      ? 'border-[#00AEEF] bg-[#E8F5FD] shadow-sm'
                      : 'border-[#C3D9F0] bg-white hover:border-[#8BB9E0]'
                  }`}
                >
                  <input
                    type="radio"
                    name="evidenceAvailable"
                    value={option}
                    checked={formData.evidenceAvailable === option}
                    onChange={handleEvidenceChange}
                    className="w-5 h-5"
                    style={{ accentColor: '#00AEEF' }}
                  />
                  <span className={`ml-3 font-bold text-sm ${formData.evidenceAvailable === option ? 'text-[#0A4DA2]' : 'text-[#1E3A5F]'}`}>
                    {option}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Evidence Fields */}
          {formData.evidenceAvailable === 'Yes' && (
            <div className="space-y-5 animate-slide-down">

              <div className="space-y-3">
                <label className="form-label">Evidence Type</label>
                <select
                  name="evidenceType"
                  value={formData.evidenceType || ''}
                  onChange={handleEvidenceChange}
                  className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 outline-none text-sm font-medium bg-white border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-4 focus:ring-[#0A4DA2]/10 appearance-none cursor-pointer"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.2em 1.2em', paddingRight: '2.5rem' }}
                >
                  <option value="">Select Category</option>
                  <option value="Documents">Official Documents</option>
                  <option value="Photos">Photographic Evidence</option>
                  <option value="Videos">Video Recordings</option>
                  <option value="Correspondence">Emails / Chat Logs</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* File Upload Zone */}
              <div className="p-6 rounded-xl" style={{ backgroundColor: '#F4F8FC', border: '1px solid #C3D9F0' }}>
                <label className="form-label mb-3">Upload Files (Max 5 files, 10MB each)</label>

                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
                    dragActive
                      ? 'border-[#00AEEF] bg-[#E8F5FD]'
                      : 'border-[#C3D9F0] hover:bg-[#F4F8FC]'
                  }`}
                  onClick={() => document.getElementById('fileInput').click()}
                >
                  <input
                    type="file"
                    id="fileInput"
                    multiple
                    className="hidden"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt,.mp4,.mov"
                    onChange={handleFileChange}
                  />
                  <svg className="w-9 h-9 mx-auto mb-3" style={{ color: '#00AEEF' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <p className="text-sm font-bold text-[#1E3A5F]">Click or drag files here</p>
                  <p className="text-[11px] mt-1.5 font-medium" style={{ color: '#7EAFC8' }}>Supported: PDF, DOC, DOCX, JPG, PNG, TXT, MP4, MOV</p>
                </div>

                {formData.evidenceFiles?.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {formData.evidenceFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border" style={{ borderColor: '#C3D9F0' }}>
                        <span className="text-[11px] font-semibold text-[#1E3A5F] truncate">{file.name}</span>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); removeFile(index) }}
                          className="text-[10px] font-semibold px-2.5 py-1 rounded transition-colors"
                          style={{ color: '#7EAFC8' }}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <label className="form-label">Additional Context</label>
            <textarea
              name="evidenceDescription"
              value={formData.evidenceDescription || ''}
              onChange={handleEvidenceChange}
              rows="4"
              placeholder="Provide any additional details about the evidence..."
              className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 outline-none text-sm font-medium bg-white border-[#C3D9F0] focus:border-[#0A4DA2] focus:ring-4 focus:ring-[#0A4DA2]/10 resize-none"
            />
          </div>

        </div>
      </div>
    </div>
  )
}
