import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Complaint API endpoints
export const complaintAPI = {
  // Submit a new complaint
  submitComplaint: (formData) => {
    return apiClient.post('/complaints/submit', formData)
  },

  // Track complaint by CRN
  trackComplaint: (crn) => {
    return apiClient.get(`/complaints/track/${crn}`)
  },

  // Get all complaints (admin)
  getAllComplaints: () => {
    return apiClient.get('/complaints/')
  },

  // Get complaint details
  getComplaintDetails: (id) => {
    return apiClient.get(`/complaints/${id}/details`)
  },

  // Update complaint status (admin)
  updateComplaintStatus: (id, status) => {
    return apiClient.put(`/complaints/${id}/status`, { status })
  },

  // Filter complaints (admin)
  filterComplaints: (filters) => {
    return apiClient.get('/complaints/admin/list', { params: filters })
  },
}

// Error handler
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    return {
      status: error.response.status,
      message: error.response.data?.message || 'An error occurred',
      data: error.response.data,
    }
  } else if (error.request) {
    // Request made but no response
    return {
      status: 0,
      message: 'No response from server. Please check your internet connection.',
    }
  } else {
    // Error in request setup
    return {
      status: 0,
      message: error.message || 'An unexpected error occurred',
    }
  }
}

export default apiClient
