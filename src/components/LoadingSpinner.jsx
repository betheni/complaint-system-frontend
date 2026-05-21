import React from 'react'

export default function LoadingSpinner({ message = 'Submitting your complaint...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16 mb-6">
        <div className="absolute inset-0 border-4 rounded-full" style={{ borderColor: '#E0F2FE' }}></div>
        <div className="absolute inset-0 border-4 border-transparent rounded-full animate-spin" style={{ borderTopColor: '#0A4DA2' }}></div>
      </div>
      <p className="text-lg font-semibold text-gray-900 text-center">{message}</p>
      <p className="text-sm text-gray-600 mt-2">Please wait while we process your submission...</p>
    </div>
  )
}
