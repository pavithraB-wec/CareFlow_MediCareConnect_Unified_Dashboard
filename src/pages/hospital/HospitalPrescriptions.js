import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pill, Plus, AlertTriangle, CheckCircle } from 'lucide-react';
import { pageVariants } from '../../styles/theme';
import { MOCK_PRESCRIPTIONS, DRUG_DATABASE, DRUG_CONFLICTS } from '../../services/hospitalService';

export default function HospitalPrescriptions() {
  const [prescriptions, setPrescriptions] = useState(MOCK_PRESCRIPTIONS);
  const [showAdd, setShowAdd] = useState(false);
  const [newMed, setNewMed] = useState({ name:'', dosage:'', frequency:'', duration:'' });
  const [selectedPx, setSelectedPx] = useState(MOCK_PRESCRIPTIONS[0]?.id);
  const [conflict, setConflict] = useState(null);

  const checkConflict = (medName) => {
    const current = prescriptions.find(p => p.id===selectedPx);
    if (!current) return;
    for (const ex of current.medications) {
      const k1=`${ex.name}+${medName}`, k2=`${medName}+${ex.name}`;
      if (DRUG_CONFLICTS[k1]) { setConflict(DRUG_CONFLICTS[k1]); return; }
      if (DRUG_CONFLICTS[k2]) { setConflict(DRUG_CONFLICTS[k2]); return; }
    }
    setConflict(null);
  };

  const addMed = () => {
    if (!newMed.name||!newMed.dosage) return;
    setPrescriptions(prev => prev.map(p => p.id===selectedPx?{...p,medications:[...p.medications,{...newMed}],conflict:!!conflict,conflictNote:conflict}:p));
    setNewMed({ name:'', dosage:'', frequency:'', duration:'' }); setShowAdd(false); setConflict(null);
  };

  const currentPx = prescriptions.find(p => p.id===selectedPx);

  return (
    <motion.div key="hosp-rx" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="p-4 md:p-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background:'rgba(168,85,247,0.14)', border:'1px solid rgba(168,85,247,0.28)' }}><Pill size={20} color="#a855f7" /></div>
        <div>
          <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.5rem', color:'#f1f5f9' }}>Prescription Panel</h1>
          <div style={{ fontSize:12, color:'rgba(255,255,255,0.38)', fontFamily:'DM Sans' }}>Add medicines · View history · Drug conflict alert</div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-premium p-4">
          <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'0.95rem', color:'#f1f5f9', marginBottom:12 }}>Patients</div>
          <div className="space-y-2">
            {prescriptions.map(p => (
              <motion.div key={p.id} whileHover={{ x:2 }} onClick={() => setSelectedPx(p.id)}
                className="flex items-center gap-3 p-3 rounded-xl cursor-pointer"
                style={{ background:selectedPx===p.id?'rgba(168,85,247,0.1)':'rgba(255,255,255,0.03)', border:`1px solid ${selectedPx===p.id?'rgba(168,85,247,0.28)':'rgba(255,255,255,0.06)'}` }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg" style={{ background:'rgba(255,255,255,0.06)' }}>👤</div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontSize:13, fontWeight:600, color:'#e2e8f0', fontFamily:'DM Sans' }}>{p.patient}</div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)' }}>ID: {p.patientId}</div>
                </div>
                {p.conflict && <AlertTriangle size={14} color="#f59e0b" />}
              </motion.div>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          {currentPx ? (
            <div className="space-y-4">
              <div className="card-premium p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1.1rem', color:'#f1f5f9' }}>{currentPx.patient}</div>
                    <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans' }}>Age {currentPx.age} · {currentPx.bloodGroup} · {currentPx.patientId}</div>
                  </div>
                  <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans' }}>{currentPx.date}</div>
                </div>
                {currentPx.conflict && (
                  <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="flex items-start gap-2 p-3 rounded-xl" style={{ background:'rgba(245,158,11,0.1)', border:'1px solid rgba(245,158,11,0.25)' }}>
                    <AlertTriangle size={15} color="#f59e0b" className="flex-shrink-0 mt-0.5" />
                    <span style={{ fontSize:13, color:'#fbbf24', fontFamily:'DM Sans' }}>{currentPx.conflictNote}</span>
                  </motion.div>
                )}
              </div>
              <div className="card-premium p-5">
                <div className="flex items-center justify-between mb-4">
                  <span style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'0.95rem', color:'#f1f5f9' }}>Medications</span>
                  <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.95 }} onClick={() => setShowAdd(v=>!v)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold"
                    style={{ background:'rgba(168,85,247,0.12)', border:'1px solid rgba(168,85,247,0.28)', color:'#c084fc', fontFamily:'DM Sans', cursor:'pointer' }}>
                    <Plus size={13} /> Add Medicine
                  </motion.button>
                </div>
                <AnimatePresence>
                  {showAdd && (
                    <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} exit={{ opacity:0, height:0 }} className="overflow-hidden mb-4">
                      <div className="p-4 rounded-xl space-y-3" style={{ background:'rgba(168,85,247,0.06)', border:'1px solid rgba(168,85,247,0.2)' }}>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', display:'block', marginBottom:4 }}>Medicine Name</label>
                            <input list="drug-list" className="input-modern" style={{ fontSize:13 }} placeholder="Search medicine..." value={newMed.name}
                              onChange={e => { setNewMed(v => ({...v,name:e.target.value})); checkConflict(e.target.value); }} />
                            <datalist id="drug-list">{DRUG_DATABASE.map(d => <option key={d} value={d} />)}</datalist>
                          </div>
                          <div>
                            <label style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', display:'block', marginBottom:4 }}>Dosage</label>
                            <input className="input-modern" style={{ fontSize:13 }} placeholder="e.g. 25mg" value={newMed.dosage} onChange={e => setNewMed(v => ({...v,dosage:e.target.value}))} />
                          </div>
                          <div>
                            <label style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', display:'block', marginBottom:4 }}>Frequency</label>
                            <input className="input-modern" style={{ fontSize:13 }} placeholder="e.g. Twice daily" value={newMed.frequency} onChange={e => setNewMed(v => ({...v,frequency:e.target.value}))} />
                          </div>
                          <div>
                            <label style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', display:'block', marginBottom:4 }}>Duration</label>
                            <input className="input-modern" style={{ fontSize:13 }} placeholder="e.g. 30 days" value={newMed.duration} onChange={e => setNewMed(v => ({...v,duration:e.target.value}))} />
                          </div>
                        </div>
                        {conflict && (
                          <div className="flex items-center gap-2 p-2 rounded-lg" style={{ background:'rgba(245,158,11,0.1)', border:'1px solid rgba(245,158,11,0.25)' }}>
                            <AlertTriangle size={13} color="#f59e0b" />
                            <span style={{ fontSize:12, color:'#fbbf24', fontFamily:'DM Sans' }}>{conflict}</span>
                          </div>
                        )}
                        <div className="flex gap-2">
                          <motion.button whileTap={{ scale:0.95 }} onClick={addMed}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold"
                            style={{ background:conflict?'rgba(245,158,11,0.15)':'rgba(16,185,129,0.15)', border:`1px solid ${conflict?'rgba(245,158,11,0.28)':'rgba(16,185,129,0.28)'}`, color:conflict?'#fbbf24':'#10b981', fontFamily:'DM Sans', cursor:'pointer' }}>
                            {conflict?<AlertTriangle size={13} />:<CheckCircle size={13} />} {conflict?'Add Anyway':'Add Medicine'}
                          </motion.button>
                          <motion.button whileTap={{ scale:0.95 }} onClick={() => setShowAdd(false)}
                            className="px-3 py-2 rounded-xl" style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'rgba(255,255,255,0.5)', fontFamily:'DM Sans', fontSize:13, cursor:'pointer' }}>Cancel</motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="space-y-2">
                  {currentPx.medications.map((m,i) => (
                    <motion.div key={i} initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0, transition:{ delay:i*0.05 } }}
                      className="flex items-center gap-3 p-3 rounded-xl" style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}>
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background:'rgba(168,85,247,0.12)' }}><Pill size={14} color="#c084fc" /></div>
                      <div>
                        <div style={{ fontSize:13, fontWeight:600, color:'#e2e8f0', fontFamily:'DM Sans' }}>{m.name} · {m.dosage}</div>
                        <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)' }}>{m.frequency} · {m.duration}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {currentPx.notes && (
                  <div className="mt-4 p-3 rounded-xl" style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}>
                    <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', marginBottom:4 }}>Doctor Notes</div>
                    <div style={{ fontSize:13, color:'#e2e8f0', fontFamily:'DM Sans' }}>{currentPx.notes}</div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="card-premium p-8 text-center"><div style={{ fontSize:32, marginBottom:8 }}>💊</div><div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1rem', color:'#f1f5f9' }}>Select a patient</div></div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
