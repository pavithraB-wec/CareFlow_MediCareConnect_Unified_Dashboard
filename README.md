![CareFlow Dashboard](https://raw.githubusercontent.com/pavithraB-wec/CareFlow_MediCareConnect_Unified_Dashboard/main/dashboard.png)
# 🏥 CareFlow MediCareConnect — Unified Dashboard v3.0

A complete unified React app with **two portals** running as a single dashboard.

## live link
https://careflow-medicareconnect-unified-vi80.onrender.com

## 🚀 Quick Start

```bash
npm install
npm start
```

App runs at: **http://localhost:3000**

## 🔐 Demo Credentials

### Patient Portal (`/login`)
- **Email:** `patient@careflow.in`  |  **Password:** `Care@123`

### Hospital Dashboard (`/hospital/login`)
- **Email:** `doctor@hospital.in`  |  **Password:** `Doc@123`

## 🗂️ All Pages

### Landing
- `/` — Portal Selection (choose Patient or Hospital)

### 🧑‍⚕️ Patient Portal
- `/login` — Patient Login
- `/dashboard` — Health Dashboard (vitals, medications, appointments)
- `/emergency` — SOS Emergency + Ambulance Tracking
- `/appointments` — Book & Manage Appointments
- `/records` — Medical Records
- `/reports` — Report Validity Tracker
- `/profile` — Patient Profile + Insurance

### 🏥 Hospital Portal
- `/hospital/login` — Doctor/Admin Login
- `/hospital/dashboard` — Overview (live stats, emergency, queue, beds)
- `/hospital/emergency` — Real-Time Emergency Panel (Accept/Reject)
- `/hospital/beds` — Bed Management (ICU, General, Emergency, Pediatric)
- `/hospital/patients` — Patient Queue (OPD list, cancer priority)
- `/hospital/admissions` — Admissions Manager (approve, assign rooms)
- `/hospital/prescriptions` — Prescription Panel + Drug Conflict Detection
- `/hospital/qrscanner` — QR Scanner → fetch patient history & meds

## 🏆 Key Features
✔ Dual portal — Patient + Hospital in one unified app
✔ Real-time emergency panel — Accept/Reject incoming cases
✔ Drug conflict detection — Warfarin + Ibuprofen = ⚠️ alert
✔ QR patient scan — Instantly fetch history + prescriptions
✔ Bed management — ICU/General/Emergency/Pediatric with live capacity
✔ Cancer priority queue — Purple badge for cancer patients
✔ Full auth guards — Each portal has its own auth context
