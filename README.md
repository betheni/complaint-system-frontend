# Frontend Structure - Complaint & Concern Reporting Portal

## Project Setup

### Installation
```bash
cd client
npm install
npm run dev
```

### Build
```bash
npm run build
npm run preview
```

## Folder Structure

```
client/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Header.jsx       # Portal header
│   │   ├── Footer.jsx       # Portal footer
│   │   └── StepIndicator.jsx # Step progress indicator
│   │
│   ├── pages/               # Step components
│   │   ├── ReporterInfo.jsx     # Step 1
│   │   ├── ComplaintDetails.jsx # Step 2
│   │   ├── SubjectInfo.jsx      # Step 3
│   │   ├── SupportingEvidence.jsx # Step 4
│   │   ├── Declaration.jsx      # Step 5
│   │   └── Confirmation.jsx     # Step 6
│   │
│   ├── layouts/             # Layout components
│   │   └── MainLayout.jsx   # Main layout wrapper
│   │
│   ├── utils/               # Utility functions
│   │   ├── api.js          # API communication
│   │   └── validators.js   # Form validation
│   │
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
│
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── postcss.config.js        # PostCSS configuration
└── .env.example             # Environment variables template
```

## Components Description

### 1. **ReporterInfo (Step 1)**
   - Named/Anonymous submission option
   - Conditional display of personal details
   - Category selection

### 2. **ComplaintDetails (Step 2)**
   - Complaint title
   - Complaint type selection
   - Date of incident
   - Detailed description (minimum 50 chars)

### 3. **SubjectInfo (Step 3)**
   - Subject name
   - Department
   - Senior management flag (auto-escalates to CIABOC)

### 4. **SupportingEvidence (Step 4)**
   - File upload capability
   - Support for multiple file formats
   - File size validation (10MB max)

### 5. **Declaration (Step 5)**
   - Terms & conditions acceptance
   - Confidentiality agreement
   - Anti-retaliation policy

### 6. **Confirmation (Step 6)**
   - Review of all submitted information
   - CRN display after submission
   - Final submission confirmation

## API Integration

All API calls are handled through `utils/api.js`:

- `submitComplaint()` - POST new complaint
- `trackComplaint(crn)` - GET complaint by CRN
- `getAllComplaints()` - GET all complaints (admin)
- `getComplaintDetails(id)` - GET complaint details
- `updateComplaintStatus()` - PUT complaint status
- `filterComplaints()` - GET filtered complaints

## Environment Variables

Create `.env` file from `.env.example`:

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_TITLE=Complaint & Concern Reporting Portal
```

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **PostCSS/Autoprefixer** - CSS processing

## Features

✅ 6-step complaint form with progress indicator
✅ Conditional field rendering based on user input
✅ Form validation with error messages
✅ File upload with validation
✅ Responsive design using Tailwind CSS
✅ API integration with backend
✅ Accessibility considerations
✅ Dark/Light mode ready

## Notes

- All styling uses Tailwind CSS utility classes
- Form state is managed in App.jsx using React hooks
- Components receive formData and setFormData as props
- Conditional logic implemented for Anonymous vs Named submissions
- Senior management flag automatically escalates to CIABOC
