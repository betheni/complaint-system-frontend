import React from 'react'

const stepLabels = ['Reporter', 'Details', 'Subject', 'Evidence', 'Declaration', 'Confirm']

export default function StepIndicator({ currentStep, totalSteps = 6, crn = '' }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-6 py-5 px-3 bg-white rounded-2xl border border-blue-100 shadow-sm animate-fade-in-down max-w-[900px] mx-auto">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const isCompleted = index < currentStep
        const isActive    = index === currentStep
        const isStep6     = index === totalSteps - 1   // index 5

        /* ── Step 6 colour logic ─────────────────────────────────────────────
         *  Pre-submit (no CRN yet) → BLUE  — indicates the process is active
         *  Post-submit (CRN exists)  → GREEN — confirms full completion
         * ───────────────────────────────────────────────────────────────────*/
        let bgColor = ''
        if (isStep6 && crn) {
          /* ✅ Submission complete → solid GREEN */
          bgColor = 'bg-gradient-to-br from-[#10B981] to-[#059669] text-white shadow-md'
        } else if (isStep6 && isActive) {
          /* 🔵 Active Step 6, not yet submitted → BLUE */
          bgColor = 'bg-gradient-to-br from-[#0A4DA2] to-[#1A6ABC] text-white shadow-md'
        } else if (isCompleted) {
          /* Steps 1–5 completed → GREEN with checkmark */
          bgColor = 'bg-gradient-to-br from-[#10B981] to-[#0A8F7A] text-white shadow-sm'
        } else if (isActive) {
          /* Steps 1–5 currently active → BLUE */
          bgColor = 'bg-gradient-to-br from-[#00AEEF] to-[#0A4DA2] text-white shadow-md ring-3 ring-[#0A4DA2]/25'
        } else {
          /* Future steps → muted */
          bgColor = 'bg-[#D6E8F7] text-[#5A8EBB]'
        }

        /* Connector line */
        const connector = index < totalSteps - 1
          ? isCompleted
            ? 'bg-gradient-to-r from-[#10B981] to-[#0A8F7A] shadow-sm'
            : 'bg-[#D6E8F7]'
          : null

        const labelColor = isActive || isCompleted ? 'text-[#0A4DA2] font-bold' : 'text-[#7EAFC8]'

        return (
          <React.Fragment key={index}>
            {/* Step circle */}
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${bgColor}`}
              >
                {isCompleted ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span className={`text-[9px] uppercase tracking-wide text-center leading-tight ${labelColor}`}>
                {stepLabels[index]}
              </span>
            </div>

            {/* Connector line */}
            {connector && (
              <div
                className={`h-[3px] flex-1 min-w-[18px] rounded-full transition-all duration-300 ${connector}`}
              />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
