// Format date to YYYY-MM-DD
export const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

// Validate email format
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Validate phone number (basic international format)
export const validatePhone = (phone) => {
  const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/
  return re.test(phone)
}

// Validate phone number - more flexible version
export const validatePhoneStrict = (phone) => {
  // Remove spaces, dashes, parentheses
  const cleaned = phone.replace(/[\s\-()]/g, '')
  // Check if it's a valid phone number (at least 7 digits)
  return /^\+?[0-9]{7,15}$/.test(cleaned)
}

// Format file size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

// Trim and validate text field
export const validateTextField = (text, minLength = 0, maxLength = Infinity) => {
  if (!text) return false
  const trimmed = text.trim()
  return trimmed.length >= minLength && trimmed.length <= maxLength
}

// Validate form data completeness for each step
export const validateFormData = (formData, currentStep) => {
  const errors = {}

  switch (currentStep) {
    case 0: // Step 1: Reporter Info
      if (formData.submissionType === 'Named') {
        if (!formData.reporterName?.trim()) {
          errors['reporterName'] = 'Name is required'
        }
        if (!formData.reporterEmail?.trim()) {
          errors['reporterEmail'] = 'Email is required'
        } else if (!validateEmail(formData.reporterEmail)) {
          errors['reporterEmail'] = 'Invalid email format'
        }
        if (!formData.reporterPhone?.trim()) {
          errors['reporterPhone'] = 'Phone is required'
        } else if (!validatePhoneStrict(formData.reporterPhone)) {
          errors['reporterPhone'] = 'Invalid phone number format'
        }
      }
      if (!formData.reporterCategory?.trim()) {
        errors['reporterCategory'] = 'Category is required'
      }
      break

   case 1: // Step 2: Complaint Details

  if (!formData.complaintCategory?.trim()) {
    errors['complaintCategory'] = 'Category is required'
  }

  if (!formData.location?.trim()) {
    errors['location'] = 'Location is required'
  }

  if (!formData.frequency?.trim()) {
    errors['frequency'] = 'Frequency is required'
  }

  if (!formData.awarenessSource?.trim()) {
    errors['awarenessSource'] = 'Awareness source is required'
  }

  if (!formData.previouslyReported?.trim()) {
    errors['previouslyReported'] = 'Please indicate if previously reported'
  }

  const desc = formData.description || ''

  if (!desc.trim()) {
    errors['description'] = 'Description is required'
  } else if (desc.trim().length < 250) {
    errors['description'] = `Description must be at least 250 characters (currently ${desc.length})`
  } else if (desc.length > 5000) {
    errors['description'] = 'Description must not exceed 5000 characters'
  }

  if (!formData.dateOfIncident?.trim()) {
    errors['dateOfIncident'] = 'Date of incident is required'
  } else {
    const incidentDate = new Date(formData.dateOfIncident)
    const today = new Date()
    if (incidentDate > today) {
      errors['dateOfIncident'] = 'Date cannot be in the future'
    }
  }

  break

    case 2: // Step 3: Subject Info
      if (!formData.subjectName?.trim()) {
        errors['subjectName'] = 'Subject name is required'
      }
      if (!formData.subjectDepartment?.trim()) {
        errors['subjectDepartment'] = 'Department is required'
      }
      if (formData.involvesSeniorManagement && !formData.seniorManagementInfo?.trim()) {
        errors['seniorManagementInfo'] = 'Senior management names are required when this option is selected'
      }
      break

    case 3: // Step 4: Supporting Evidence
      if (!formData.evidenceAvailable) {
        errors['evidenceAvailable'] = 'Please select whether you have evidence'
      }
      break

    case 4: // Step 5: Declaration
      if (!formData.agreedToTerms) {
        errors['agreedToTerms'] = 'You must accept the terms and conditions'
      }
      if (!formData.understoodConfidentiality) {
        errors['understoodConfidentiality'] = 'You must accept the confidentiality agreement'
      }
      if (!formData.captchaVerified) {
        errors['captchaVerified'] = 'You must complete the CAPTCHA verification'
      }
      break

    case 5: // Step 6: Confirmation
      // No validation needed for confirmation
      break

    default:
      break
  }

  return errors
}

// Check if a specific step is valid
export const isStepValid = (formData, step) => {
  const errors = validateFormData(formData, step)
  return Object.keys(errors).length === 0
}

// Check if all previous steps are valid
export const areAllPreviousStepsValid = (formData, currentStep) => {
  for (let i = 0; i < currentStep; i++) {
    if (!isStepValid(formData, i)) {
      return false
    }
  }
  return true
}

// Generate a CRN (Case Reference Number)
export const generateCRN = () => {
  const year = new Date().getFullYear()
  const randomNum = Math.floor(Math.random() * 1000000).toString().padStart(6, '0')
  return `IAU-${year}-${randomNum}`
}

// Prepare submission data in proper JSON structure for API
export const prepareSubmissionData = (formData, crn) => {
  // 🔴 CRITICAL: Convert date string (YYYY-MM-DD) to proper Date object
  let dateOfIncident = null
  if (formData.dateOfIncident) {
    const dateObj = new Date(formData.dateOfIncident)
    // Ensure valid date
    if (!isNaN(dateObj.getTime())) {
      dateOfIncident = dateObj
    }
  }

  const submissionData = {
    // Metadata
    crn: crn,
    submittedAt: new Date().toISOString(),
    
    // Reporter Information (Step 1)
    reporter: {
      type: formData.submissionType,
      ...(formData.submissionType === 'Named' && {
        name: formData.reporterName?.trim() || null,
        email: formData.reporterEmail?.trim() || null,
        phone: formData.reporterPhone?.trim() || null,
      }),
      category: formData.reporterCategory?.trim() || null,
    },

    // Complaint Information (Step 2)
    complaint: {
      category: formData.complaintCategory?.trim() || null,
      description: formData.description?.trim() || null,
      dateOfIncident: dateOfIncident,
      location: formData.location?.trim() || null,
      frequency: formData.frequency || null,
      awarenessSource: formData.awarenessSource?.trim() || null,
      previouslyReported: formData.previouslyReported || null,
    },

    // Subject Information (Step 3)
    subject: {
      name: formData.subjectName?.trim() || null,
      department: formData.subjectDepartment?.trim() || null,
      involvesSeniorManagement: formData.involvesSeniorManagement || false,
      ...(formData.involvesSeniorManagement && {
        seniorManagementInfo: formData.seniorManagementInfo?.trim() || null,
        escalatedToCIABOC: true,
      }),
    },

    // Evidence Information (Step 4)
    evidence: {
      available: formData.evidenceAvailable === 'Yes',
      fileCount: formData.evidenceFiles?.length || 0,
      description: formData.evidenceDescription?.trim() || null,
    },

    // Declaration & Consent (Step 5)
    consent: {
      agreedToTerms: formData.agreedToTerms || false,
      understoodConfidentiality: formData.understoodConfidentiality || false,
      captchaVerified: formData.captchaVerified || false,
    },

    // Status
    status: 'RECEIVED',
    requiresFollowUp: formData.submissionType === 'Named',
  }

  return submissionData
}

// Validate entire form before submission
export const validateEntireForm = (formData) => {
  const allErrors = {}
  for (let step = 0; step < 5; step++) { // Exclude confirmation step (5)
    const stepErrors = validateFormData(formData, step)
    if (Object.keys(stepErrors).length > 0) {
      allErrors[`step${step + 1}`] = stepErrors
    }
  }
  return allErrors
}

export default {
  formatDate,
  validateEmail,
  validatePhone,
  validatePhoneStrict,
  formatFileSize,
  validateTextField,
  validateFormData,
  isStepValid,
  areAllPreviousStepsValid,
  generateCRN,
  prepareSubmissionData,
  validateEntireForm,
}
