import React, { useCallback, useState } from 'react'

export default function Confirmation({ formData, setFormData, submitted = false }) {
  const isSubmitted = submitted || formData.submitted || (formData.crn && formData.crn !== '')
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    if (!formData.crn) return
    try {
      await navigator.clipboard.writeText(formData.crn)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* clipboard API unavailable — fall back to textarea select */
      const ta = document.createElement('textarea')
      ta.value = formData.crn
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }, [formData.crn])

  const handleHome = () => {
    window.location.href = '/'
  }

  return (
    <div className="stage-6-bg page-wrapper animate-fade-in relative">
       <div className="mx-auto w-full" style={{ maxWidth: '800px' }}>
         <div className="form-container space-y-7 animate-slt-gradient-shift">

          {isSubmitted ? (
            <>
              {/* Success Banner */}
              <div className="rounded-xl px-5 py-4" style={{ backgroundColor: '#ECFDF5', border: '1px solid #6EE7B7' }}>
                <p className="font-bold text-sm" style={{ color: '#065F46' }}>Your complaint has been submitted successfully.</p>
              </div>

              {/* CRN Card */}
              <div
                className="rounded-xl px-6 py-10 text-center shadow-sm"
                style={{ background: 'linear-gradient(135deg, #D9EEFF 0%, #C3D9F0 100%)', border: '1px solid #C3D9F0' }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#0A4DA2' }}>Case Reference Number</p>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="group mt-3 cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
                  title="Click to copy CRN"
                >
                  <p className="text-4xl font-black break-all tracking-tight" style={{ color: '#0A4DA2' }}>
                    {formData.crn}
                  </p>
                  <p className="text-xs mt-1.5 transition-all" style={{ color: copied ? '#059669' : '#7EAFC8' }}>
                    {copied ? '✓ Copied to clipboard' : 'Tap to copy'}
                  </p>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  onClick={handleCopy}
                  className="px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200"
                  style={{ backgroundColor: '#F4F8FC', border: '1px solid #C3D9F0', color: '#0A4DA2' }}
                >
                  {copied ? '✓ Copied' : 'Copy CRN'}
                </button>
                <button
                  onClick={handleHome}
                  className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-200 shadow-sm"
                  style={{ background: 'linear-gradient(135deg, #0A4DA2, #1A6ABC)' }}
                >
                  ← Back to Home
                </button>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="text-2xl font-bold text-[#1E3A5F] mb-1">Review &amp; Submit</h2>
                <p className="text-xs font-medium" style={{ color: '#7EAFC8' }}>Step 6 of 6 — Please review the form before submitting</p>
              </div>

              <div className="flex justify-center pt-6">
                <button
                  onClick={() => {/* handled by parent via currentStep === 4 */ }}
                  className="px-8 py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-200 shadow-sm"
                  style={{ background: 'linear-gradient(135deg, #0A4DA2, #1A6ABC)' }}
                >
                  Submit Complaint
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  )
}
