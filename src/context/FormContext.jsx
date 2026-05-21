import React, { createContext, useState, useEffect, useCallback } from 'react'

export const FormContext = createContext()

const STORAGE_KEY = 'complaint_form_data'
const AUTO_SAVE_DELAY = 1000 // Auto-save after 1 second of inactivity

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    // Step 1: Reporter Information
    submissionType: 'Named',
    reporterName: '',
    reporterEmail: '',
    reporterPhone: '',
    reporterCategory: '',

    // Step 2: Complaint Details
complaintCategory: '',
description: '',
dateOfIncident: '',
location: '',
frequency: '',

    // Step 3: Subject Information
    subjectName: '',
    subjectDepartment: '',
    involvesSeniorManagement: false,
    seniorManagementInfo: '',

    // Step 4: Supporting Evidence
    evidenceAvailable: 'No',
    evidenceFiles: [],
    evidenceDescription: '',

    // Step 5: Declaration
    agreedToTerms: false,
    understoodConfidentiality: false,
    captchaVerified: false,

    // Additional fields
    crn: '',
    submitted: false,
  })

  const [lastSaved, setLastSaved] = useState(null)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  let autoSaveTimer

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY)
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        setFormData(parsedData)
      } catch (error) {
        console.error('Error loading saved form data:', error)
      }
    }
  }, [])

  // Auto-save functionality with debounce
  useEffect(() => {
    clearTimeout(autoSaveTimer)
    
    if (!formData.submitted) {
      setHasUnsavedChanges(true)
      
      autoSaveTimer = setTimeout(() => {
        try {
          // Don't save files to localStorage, only serialize the rest
          const dataToSave = {
            ...formData,
            evidenceFiles: [], // Clear files from storage
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave))
          setLastSaved(new Date())
          setHasUnsavedChanges(false)
          console.log('Form data auto-saved')
        } catch (error) {
          console.error('Error auto-saving form data:', error)
        }
      }, AUTO_SAVE_DELAY)
    }

    return () => clearTimeout(autoSaveTimer)
  }, [formData])

  const updateFormData = useCallback((updates) => {
    setFormData(prev => ({
      ...prev,
      ...updates
    }))
  }, [])

  const clearFormData = useCallback(() => {
    const emptyFormData = {
      submissionType: 'Named',
      reporterName: '',
      reporterEmail: '',
      reporterPhone: '',
      reporterCategory: '',
      complaintTitle: '',
      complaintType: '',
      complaintDescription: '',
      complaintDate: '',
      subjectName: '',
      subjectDepartment: '',
      involvesSeniorManagement: false,
      seniorManagementInfo: '',
      evidenceAvailable: 'No',
      evidenceFiles: [],
      evidenceDescription: '',
      agreedToTerms: false,
      understoodConfidentiality: false,
      captchaVerified: false,
      crn: '',
      submitted: false,
    }
    setFormData(emptyFormData)
    localStorage.removeItem(STORAGE_KEY)
    setLastSaved(null)
    setHasUnsavedChanges(false)
  }, [])

  const value = {
    formData,
    setFormData: updateFormData,
    clearFormData,
    hasUnsavedChanges,
    lastSaved,
  }

  return (
    <FormContext.Provider value={value}>
      {children}
    </FormContext.Provider>
  )
}

export const useFormContext = () => {
  const context = React.useContext(FormContext)
  if (!context) {
    throw new Error('useFormContext must be used within FormProvider')
  }
  return context
}
