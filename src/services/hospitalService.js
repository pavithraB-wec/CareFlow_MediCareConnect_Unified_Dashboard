export const HOSPITAL_USER = {
  id: 'HSP-001', name: 'Dr. Smith', email: 'doctor@hospital.in',
  password: 'Doc@123', role: 'Doctor', hospital: 'JIPMER, Puducherry',
  department: 'Emergency & General Medicine',
};
export const MOCK_EMERGENCY_CASES = [
  { id: 'E001', name: 'Mark Johnson', condition: 'Chest Pain', age: 45, priorityScore: 95, eta: 75, location: 'Anna Nagar, 2.1km', bloodGroup: 'O+', status: 'incoming', time: '10:32 AM' },
  { id: 'E002', name: 'Emily Clark', condition: 'Severe Burn', age: 62, priorityScore: 87, eta: 99, location: 'Lawspet, 3.4km', bloodGroup: 'A+', status: 'incoming', time: '10:38 AM' },
  { id: 'E003', name: 'Ravi Kumar', condition: 'Stroke Symptoms', age: 58, priorityScore: 99, eta: 45, location: 'White Town, 1.2km', bloodGroup: 'B-', status: 'accepted', time: '10:15 AM' },
];
export const MOCK_BEDS = {
  icu: { total: 8, occupied: 5, ward: 'ICU' },
  general: { total: 25, occupied: 21, ward: 'General' },
  emergency: { total: 10, occupied: 7, ward: 'Emergency' },
  pediatric: { total: 12, occupied: 6, ward: 'Pediatric' },
};
export const MOCK_PATIENT_QUEUE = [
  { id: 'Q001', name: 'Sarah Miller', age: 34, condition: 'Fleaker Illness', time: '10:30 AM', token: 'Jabas', priority: 'normal', status: 'waiting' },
  { id: 'Q002', name: 'Paul Brown', age: 52, condition: 'Heart Disease', time: '11:00 AM', token: '0390', priority: 'high', status: 'waiting' },
  { id: 'Q003', name: 'Patricia Lee', age: 28, condition: 'Oncology Review', time: '11:15 AM', token: '1035', priority: 'cancer', status: 'waiting' },
  { id: 'Q004', name: 'Richard Davis', age: 60, condition: 'Fleaker Illness', time: '11:30 AM', token: 'RD60', priority: 'normal', status: 'in-progress' },
  { id: 'Q005', name: 'Linda Chen', age: 45, condition: 'Diabetes Review', time: '12:00 PM', token: 'LC45', priority: 'normal', status: 'waiting' },
];
export const MOCK_ADMISSIONS = [
  { id: 'A001', name: 'John Doe', age: 55, bloodGroup: 'O+', condition: 'Post-Surgery Recovery', room: null, status: 'pending', requestTime: '10:20 AM' },
  { id: 'A002', name: 'Laura White', age: 50, bloodGroup: 'A-', condition: 'Cardiac Monitoring', room: 'Room 204', status: 'approved', requestTime: '09:45 AM' },
  { id: 'A003', name: 'David Roy', age: 72, bloodGroup: 'B+', condition: 'Respiratory Issues', room: null, status: 'pending', requestTime: '10:55 AM' },
];
export const MOCK_PRESCRIPTIONS = [
  { id: 'P001', patient: 'John Doe', patientId: 'CF-2024-055', age: 55, bloodGroup: 'O+', doctor: 'Dr. Smith', date: '2024-03-26', medications: [{ name: 'Metoprolol', dosage: '25mg', frequency: 'Twice daily', duration: '30 days' }, { name: 'Aspirin', dosage: '75mg', frequency: 'Once daily', duration: '30 days' }], notes: 'Monitor BP. Avoid strenuous activity for 2 weeks.', conflict: false },
  { id: 'P002', patient: 'Sarah Miller', patientId: 'CF-2024-034', age: 34, bloodGroup: 'A+', doctor: 'Dr. Smith', date: '2024-03-25', medications: [{ name: 'Warfarin', dosage: '5mg', frequency: 'Once daily', duration: '14 days' }, { name: 'Ibuprofen', dosage: '400mg', frequency: 'As needed', duration: '7 days' }], notes: 'Follow-up in 1 week.', conflict: true, conflictNote: '⚠️ Warfarin + Ibuprofen: Increased bleeding risk' },
];
export const DRUG_DATABASE = ['Metoprolol','Aspirin','Warfarin','Ibuprofen','Lisinopril','Atorvastatin','Metformin','Amlodipine','Omeprazole','Paracetamol','Amoxicillin','Ciprofloxacin','Doxycycline','Prednisone','Insulin'];
export const DRUG_CONFLICTS = { 'Warfarin+Ibuprofen': '⚠️ Increased bleeding risk', 'Warfarin+Aspirin': '⚠️ Increased bleeding risk', 'Metformin+Alcohol': '⚠️ Lactic acidosis risk', 'Lisinopril+Potassium': '⚠️ Hyperkalemia risk' };
