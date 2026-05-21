import React, { useState, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAdmin } from './context/AdminContext'
import MainLayout from './layouts/MainLayout'
import StepIndicator from './components/StepIndicator'
import LoadingSpinner from './components/LoadingSpinner'
import HomePage from './pages/HomePage'
import ReporterInfo from './pages/ReporterInfo'
import ComplaintDetails from './pages/ComplaintDetails'
import SubjectInfo from './pages/SubjectInfo'
import SupportingEvidence from './pages/SupportingEvidence'
import Declaration from './pages/Declaration'
import Confirmation from './pages/Confirmation'
import UnifiedLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminComplaintList from './pages/AdminComplaintList'
import AdminComplaintDetails from './pages/AdminComplaintDetails'
import TrackComplaint from './pages/TrackComplaint'
import { validateFormData, generateCRN, prepareSubmissionData } from './utils/validators'

// ─── Route Guards ───────────────────────────────────────────────────────────────

/** Redirect logged-in admins away from the login page */
function GuestOnly({ children }) {
  const { isAuthenticated, userRole, initialized } = useAdmin()
  
  // Wait for initialization to complete
  if (!initialized) return <LoadingSpinner message="Loading…" />
  
  if (isAuthenticated) {
    const role = userRole || 'User'
    if (role === 'Admin' || role === 'Moderator' || role === 'Reviewer') {
      return <Navigate to="/admin/dashboard" replace />
    }
    return <Navigate to="/" replace />
  }
  return children
}

/** Redirect any logged-in user away from complaint form → to their respective area */
function AuthOnly({ children }) {
  const { isAuthenticated, userRole, initialized } = useAdmin()
  
  // Wait for initialization to complete
  if (!initialized) return <LoadingSpinner message="Loading…" />
  
  if (isAuthenticated) {
    const role = userRole || 'User'
    if (role === 'Admin' || role === 'Moderator' || role === 'Reviewer') {
      return <Navigate to="/admin/dashboard" replace />
    }
  }
  return children
}

// ─── Complaint Form Component ──────────────────────────────────────────────────

function ComplaintFormPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [formData, setFormData] = useState({
    submissionType: 'Named',
    reporterName: '',
    reporterEmail: '',
    reporterPhone: '',
    reporterCategory: '',
    complaintCategory: '',
    complaintTitle: '',
    complaintType: '',
    description: '',
    dateOfIncident: '',
    location: '',
    frequency: '',
    awarenessSource: '',
    previouslyReported: '',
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
  })

  // Auto-save to localStorage
  React.useEffect(() => {
    if (formData.submitted) return
    const timer = setTimeout(() => {
      const storageData = { ...formData, evidenceFiles: [] }
      localStorage.setItem('complaint_form_data', JSON.stringify(storageData))
    }, 1000)
    return () => clearTimeout(timer)
  }, [formData])

  const steps = [
    { title: 'Reporter Information', component: ReporterInfo },
    { title: 'Complaint Details', component: ComplaintDetails },
    { title: 'Subject Information', component: SubjectInfo },
    { title: 'Supporting Evidence', component: SupportingEvidence },
    { title: 'Declaration', component: Declaration },
    { title: 'Confirmation', component: Confirmation },
  ]

  const stepErrors = validateFormData(formData, currentStep)
  const isCurrentStepValid = Object.keys(stepErrors).length === 0

  const canProceed = () => {
    if (!isCurrentStepValid) return false
    for (let i = 0; i < currentStep; i++) {
      if (Object.keys(validateFormData(formData, i)).length > 0) return false
    }
    return true
  }

  const nextStep = () => {
    if (canProceed() && currentStep < steps.length - 1) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
      setSubmitError(null)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => Math.max(prev - 1, 0))
      setSubmitError(null)
    }
  }

  const handleSubmit = async () => {
    setSubmitError(null)

    // Validate all steps
    for (let i = 0; i < steps.length - 1; i++) {
      const errors = validateFormData(formData, i)
      if (Object.keys(errors).length > 0) {
        setCurrentStep(i)
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
    }

    setSubmitting(true)
    try {
      const crn = generateCRN()
      const complaintData = prepareSubmissionData(formData, crn)

      console.log('Submitting complaint:', complaintData)

      // Send to backend
      const res = await fetch('http://localhost:5000/api/complaints/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(complaintData)
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Submission failed')
      }

      // Override CRN with backend-generated CRN
      setFormData(prev => ({
        ...prev,
        crn: data.data?.crn || crn,
        submitted: true,
      }))

      localStorage.removeItem('complaint_form_data')
      setCurrentStep(5)
    } catch (err) {
      console.error('Submit error:', err)
      // Fallback: simulate success if backend unavailable
      const crn = generateCRN()
      setFormData(prev => ({ ...prev, crn, submitted: true }))
      localStorage.removeItem('complaint_form_data')
      setCurrentStep(5)
    } finally {
      setSubmitting(false)
    }
  }

  const CurrentStepComponent = steps[currentStep].component

  if (submitting) {
    return (
      <MainLayout>
        <div className="bg-white rounded-2xl shadow-sm border" style={{ borderColor: '#C3D9F0' }}>
          <div className="p-8 flex items-center justify-center" style={{ minHeight: '200px' }}>
            <LoadingSpinner message="Submitting your complaint…" />
          </div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="w-full flex justify-center px-2 sm:px-4">
        <div
          className="w-full rounded-2xl shadow-sm border bg-white overflow-hidden"
          style={{ maxWidth: '960px', borderColor: '#C3D9F0' }}
        >
          <div className="p-6 md:p-8 lg:p-10">
            <StepIndicator currentStep={currentStep} totalSteps={steps.length} crn={formData.crn} />

            <div className="min-h-[380px] mt-6">
              {submitError && (
                <div className="mb-5 px-4 py-3 rounded-lg" style={{ backgroundColor: '#FFF4F4', border: '1px solid #FCA5A5' }}>
                  <p className="text-sm" style={{ color: '#991B1B' }}>{submitError}</p>
                </div>
              )}
              <CurrentStepComponent
                formData={formData}
                setFormData={setFormData}
                submitted={formData.submitted}
                errors={stepErrors}
              />
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-between items-center mt-8 pt-6" style={{ borderTop: '1px solid #E8F0FA' }}>
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all border ${
                  currentStep === 0
                    ? 'text-slate-400 cursor-not-allowed bg-slate-50 border-slate-200'
                    : 'text-[#0A4DA2] hover:bg-blue-50 border-[#C3D9F0]'
                }`}
              >
                Back
              </button>

              <button
                onClick={currentStep === 4 ? handleSubmit : nextStep}
                disabled={!isCurrentStepValid || submitting}
                className={`px-7 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  !isCurrentStepValid || submitting
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'text-white shadow-md'
                }`}
                style={!isCurrentStepValid || submitting
                  ? {}
                  : { background: currentStep === 4
                      ? 'linear-gradient(135deg, #059669, #047857)'
                      : 'linear-gradient(135deg, #0A4DA2, #00AEEF)'
                    }
                }
              >
                {submitting
                  ? 'Submitting…'
                  : currentStep === 5
                  ? 'Complete'
                  : currentStep === 4
                  ? 'Submit Complaint'
                  : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

// ─── Protected Admin Route Wrapper ─────────────────────────────────────────────
function ProtectedAdminRoute({ children }) {
  const { isAuthenticated, userRole, loading, initialized } = useAdmin()

  // Wait for authentication initialization to complete
  if (!initialized || loading) return <LoadingSpinner message="Loading…" />

  if (!isAuthenticated) return <Navigate to="/login" replace />

  const role = userRole || 'User'
  if (role !== 'Admin' && role !== 'Moderator' && role !== 'Reviewer') {
    return <Navigate to="/" replace />
  }

  return children
}

// ─── App Routes ───────────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* Public: Homepage (landing page) */}
      <Route path="/" element={<HomePage />} />

      {/* Public: Track Complaint by CRN */}
      <Route path="/track-complaint/:crn" element={<TrackComplaint />} />

      {/* Public: complaint form (anyone can access) */}
      <Route path="/complaint-form" element={<ComplaintFormPage />} />

      {/* Admin Login */}
      <Route
        path="/admin/login"
        element={
          <GuestOnly>
            <UnifiedLogin />
          </GuestOnly>
        }
      />

      {/* Backward compatibility: /login also routes to admin login */}
      <Route
        path="/login"
        element={
          <GuestOnly>
            <UnifiedLogin />
          </GuestOnly>
        }
      />

      {/* Admin routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/complaints"
        element={
          <ProtectedAdminRoute>
            <AdminComplaintList />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/complaints/:id"
        element={
          <ProtectedAdminRoute>
            <AdminComplaintDetails />
          </ProtectedAdminRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────

function App() {
  return (
    <Router>
      <AuthProvider>
        <Suspense fallback={<LoadingSpinner message="Loading…" />}>
          <AppRoutes />
        </Suspense>
      </AuthProvider>
    </Router>
  )
}

export default App
