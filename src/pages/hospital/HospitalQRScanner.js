import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Search, User, Pill, Calendar, AlertTriangle, CheckCircle } from 'lucide-react';
import { pageVariants } from '../../styles/theme';

const MOCK_QR_PATIENTS = {
  'CF-2024-001': {
    id: 'CF-2024-001',
    name: 'Gopika Sharma',
    age: 28,
    bloodGroup: 'B+',
    allergies: 'Penicillin, Sulfa drugs',
    chronicDiseases: 'Mild Asthma',
    emergencyContact: 'Ramesh Sharma · +91 94401 77890',
    insuranceProvider: 'Star Health Insurance',
    policyNumber: 'SH-7724019',
    medications: [
      { name: 'Salbutamol', dosage: '2 puffs', frequency: 'As needed' },
      { name: 'Cetirizine', dosage: '10mg', frequency: 'Once nightly' },
      { name: 'Vitamin D3', dosage: '60,000 IU', frequency: 'Weekly' },
    ],
    history: [
      { date: 'Feb 2024', type: 'General Consultation', doctor: 'Dr. Priya Nair', notes: 'Mild asthma flare-up. Prescribed Salbutamol inhaler.' },
      { date: 'Dec 2023', type: 'Allergy Review', doctor: 'Dr. Kavita Iyer', notes: 'Cetirizine continued. Avoid Penicillin-based antibiotics.' },
    ],
    lastVisit: '28 Mar 2024',
    conflict: false,
  },
  'CF-2024-055': {
    id: 'CF-2024-055',
    name: 'John Doe',
    age: 55,
    bloodGroup: 'O+',
    allergies: 'None known',
    chronicDiseases: 'Hypertension, Post-cardiac surgery',
    emergencyContact: 'Jane Doe · +91 98765 43210',
    insuranceProvider: 'LIC Health Plus',
    policyNumber: 'LH-9921034',
    medications: [
      { name: 'Metoprolol', dosage: '25mg', frequency: 'Twice daily' },
      { name: 'Aspirin', dosage: '75mg', frequency: 'Once daily' },
    ],
    history: [
      { date: 'Mar 2024', type: 'Cardiac Monitoring', doctor: 'Dr. Smith', notes: 'Post-surgery recovery. BP stable.' },
    ],
    lastVisit: '26 Mar 2024',
    conflict: false,
  },
};

const DEMO_CODES = ['CF-2024-001', 'CF-2024-055'];

export default function HospitalQRScanner() {
  const [input, setInput] = useState('');
  const [scanned, setScanned] = useState(null);
  const [error, setError] = useState('');
  const [scanning, setScanning] = useState(false);
  const [activeTab, setActiveTab] = useState('history');

  const handleScan = (code) => {
    setScanning(true);
    setError('');
    setTimeout(() => {
      const patient = MOCK_QR_PATIENTS[code.trim()];
      if (patient) {
        setScanned(patient);
        setError('');
      } else {
        setError('Patient not found. Try: CF-2024-001 or CF-2024-055');
        setScanned(null);
      }
      setScanning(false);
    }, 900);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) handleScan(input);
  };

  return (
    <motion.div key="hospital-qr" variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="p-4 md:p-8 max-w-4xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(0,188,212,0.14)', border: '1px solid rgba(0,188,212,0.28)' }}>
          <QrCode size={20} color="#00bcd4" />
        </div>
        <div>
          <h1 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: '1.5rem', color: '#f1f5f9' }}>QR Scanner</h1>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.38)', fontFamily: 'DM Sans' }}>
            Scan patient QR · Fetch medical history instantly
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Scanner */}
        <div className="space-y-4">
          {/* QR Viewfinder */}
          <div className="card-premium p-6 flex flex-col items-center">
            <motion.div
              animate={scanning ? { scale: [1, 1.04, 1], opacity: [1, 0.7, 1] } : {}}
              transition={{ duration: 0.8, repeat: scanning ? Infinity : 0 }}
              className="w-48 h-48 rounded-2xl flex items-center justify-center mb-4 relative"
              style={{ background: 'rgba(0,188,212,0.06)', border: '2px solid rgba(0,188,212,0.25)' }}
            >
              {/* Corner brackets */}
              {[['top-0 left-0', 'border-t-2 border-l-2'],
                ['top-0 right-0', 'border-t-2 border-r-2'],
                ['bottom-0 left-0', 'border-b-2 border-l-2'],
                ['bottom-0 right-0', 'border-b-2 border-r-2']].map(([pos, cls], i) => (
                <div key={i} className={`absolute w-6 h-6 ${pos} ${cls}`}
                  style={{ borderColor: '#00bcd4', borderRadius: 2 }} />
              ))}
              {scanning ? (
                <motion.div
                  animate={{ y: ['-50%', '50%', '-50%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute w-full h-0.5"
                  style={{ background: 'linear-gradient(90deg, transparent, #00bcd4, transparent)', boxShadow: '0 0 8px #00bcd4' }}
                />
              ) : (
                <QrCode size={64} color="rgba(0,188,212,0.4)" />
              )}
            </motion.div>

            {scanning ? (
              <div style={{ fontSize: 13, color: '#00bcd4', fontFamily: 'DM Sans' }}>Scanning...</div>
            ) : (
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', fontFamily: 'DM Sans', textAlign: 'center' }}>
                Point camera at patient QR code<br />or enter patient ID below
              </div>
            )}
          </div>

          {/* Manual input */}
          <div className="card-premium p-5">
            <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '0.9rem', color: '#f1f5f9', marginBottom: 12 }}>
              Enter Patient ID Manually
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search size={15} color="rgba(255,255,255,0.3)"
                  style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  className="input-modern"
                  style={{ paddingLeft: 36, fontSize: 13 }}
                  placeholder="CF-2024-001"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                />
              </div>
              <motion.button whileTap={{ scale: 0.95 }} type="submit"
                className="px-4 py-2.5 rounded-xl font-semibold"
                style={{ background: 'linear-gradient(135deg,#00bcd4,#006064)', border: 'none', color: '#fff', fontFamily: 'DM Sans', fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                Fetch
              </motion.button>
            </form>

            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex items-center gap-2 p-2.5 rounded-xl mt-3"
                style={{ background: 'rgba(239,68,68,0.09)', border: '1px solid rgba(239,68,68,0.22)' }}>
                <AlertTriangle size={13} color="#f87171" />
                <span style={{ fontSize: 12, color: '#f87171', fontFamily: 'DM Sans' }}>{error}</span>
              </motion.div>
            )}

            {/* Demo codes */}
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'DM Sans', marginTop: 12, marginBottom: 6 }}>
              Demo patient codes:
            </div>
            <div className="flex gap-2 flex-wrap">
              {DEMO_CODES.map(code => (
                <motion.button key={code} whileTap={{ scale: 0.95 }}
                  onClick={() => { setInput(code); handleScan(code); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                  style={{ background: 'rgba(0,188,212,0.1)', border: '1px solid rgba(0,188,212,0.22)', color: '#67e8f9', fontFamily: 'DM Sans', cursor: 'pointer' }}>
                  {code}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Patient Data */}
        <div>
          <AnimatePresence mode="wait">
            {!scanned ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="card-premium p-8 flex flex-col items-center justify-center h-full"
                style={{ minHeight: 400 }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
                <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1rem', color: '#f1f5f9', textAlign: 'center' }}>
                  Scan or Enter Patient ID
                </div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans', marginTop: 6, textAlign: 'center' }}>
                  Medical history and prescriptions will appear here
                </div>
              </motion.div>
            ) : (
              <motion.div key="patient" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {/* Patient Card */}
                <div className="card-premium p-5 mb-4"
                  style={{ borderColor: 'rgba(0,188,212,0.2)', background: 'rgba(0,188,212,0.04)' }}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                      style={{ background: 'linear-gradient(135deg,rgba(0,188,212,0.2),rgba(0,96,100,0.2))' }}>
                      👤
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.1rem', color: '#f1f5f9' }}>{scanned.name}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontFamily: 'DM Sans' }}>
                        Age {scanned.age} · {scanned.bloodGroup} · {scanned.id}
                      </div>
                    </div>
                    <div className="ml-auto">
                      <CheckCircle size={22} color="#10b981" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Allergies', value: scanned.allergies },
                      { label: 'Conditions', value: scanned.chronicDiseases },
                      { label: 'Insurance', value: scanned.insuranceProvider },
                      { label: 'Last Visit', value: scanned.lastVisit },
                    ].map((item, i) => (
                      <div key={i} className="p-2 rounded-lg"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', fontFamily: 'DM Sans' }}>{item.label}</div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0', fontFamily: 'DM Sans', marginTop: 2 }}>{item.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-4">
                  {['history', 'medications'].map(tab => (
                    <motion.button key={tab} whileTap={{ scale: 0.96 }}
                      onClick={() => setActiveTab(tab)}
                      className="px-4 py-2 rounded-xl text-sm font-medium capitalize"
                      style={{
                        background: activeTab === tab ? 'rgba(0,188,212,0.14)' : 'rgba(255,255,255,0.04)',
                        border: `1px solid ${activeTab === tab ? 'rgba(0,188,212,0.3)' : 'rgba(255,255,255,0.07)'}`,
                        color: activeTab === tab ? '#67e8f9' : 'rgba(255,255,255,0.45)',
                        fontFamily: 'DM Sans', cursor: 'pointer',
                      }}>
                      {tab === 'history' ? '📋 Medical History' : '💊 Medications'}
                    </motion.button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'history' ? (
                    <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="space-y-3">
                      {scanned.history.map((h, i) => (
                        <div key={i} className="glass-card p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', fontFamily: 'DM Sans' }}>{h.type}</span>
                            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontFamily: 'DM Sans' }}>{h.date}</span>
                          </div>
                          <div style={{ fontSize: 12, color: '#00bcd4', fontFamily: 'DM Sans', marginBottom: 4 }}>{h.doctor}</div>
                          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans' }}>{h.notes}</div>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div key="meds" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="space-y-2">
                      {scanned.medications.map((m, i) => (
                        <div key={i} className="glass-card p-3 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background: 'rgba(168,85,247,0.12)' }}>
                            <Pill size={14} color="#c084fc" />
                          </div>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', fontFamily: 'DM Sans' }}>
                              {m.name} · {m.dosage}
                            </div>
                            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{m.frequency}</div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
