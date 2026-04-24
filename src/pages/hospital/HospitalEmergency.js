import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, MapPin, Clock, CheckCircle, XCircle, Activity } from 'lucide-react';
import { pageVariants, cardVariants } from '../../styles/theme';
import { MOCK_EMERGENCY_CASES } from '../../services/hospitalService';

export default function HospitalEmergency() {
  const [cases, setCases] = useState(MOCK_EMERGENCY_CASES);
  const accept = (id) => setCases(prev => prev.map(c => c.id===id?{...c,status:'accepted'}:c));
  const reject = (id) => setCases(prev => prev.filter(c => c.id!==id));
  const incoming = cases.filter(c => c.status==='incoming');
  const accepted = cases.filter(c => c.status==='accepted');
  const pc = (s) => s>=95?'#ef4444':s>=85?'#f59e0b':'#10b981';

  return (
    <motion.div key="hosp-emergency" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="p-4 md:p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background:'rgba(239,68,68,0.14)', border:'1px solid rgba(239,68,68,0.28)' }}><AlertTriangle size={20} color="#ef4444" /></div>
          <div>
            <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.5rem', color:'#f1f5f9' }}>Emergency Panel</h1>
            <div style={{ fontSize:12, color:'rgba(255,255,255,0.38)', fontFamily:'DM Sans' }}>Real-time incoming cases</div>
          </div>
        </div>
        <motion.div animate={{ opacity:[1,0.3,1] }} transition={{ duration:1.2, repeat:Infinity }}
          className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.2)' }}>
          <div className="w-2 h-2 rounded-full" style={{ background:'#ef4444' }} />
          <span style={{ fontSize:12, color:'#ef4444', fontFamily:'DM Sans', fontWeight:600 }}>Real-Time</span>
        </motion.div>
      </div>

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1.1rem', color:'#f1f5f9' }}>Incoming Cases</span>
          <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background:'rgba(239,68,68,0.15)', color:'#ef4444', fontFamily:'DM Sans' }}>{incoming.length}</span>
        </div>
        <AnimatePresence>
          {incoming.length===0?(
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="card-premium p-8 text-center">
              <div style={{ fontSize:32, marginBottom:8 }}>✅</div>
              <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1rem', color:'#f1f5f9' }}>All Clear</div>
              <div style={{ fontSize:13, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', marginTop:4 }}>No incoming emergency cases</div>
            </motion.div>
          ):(
            <div className="space-y-4">
              {incoming.map((c,i) => (
                <motion.div key={c.id} custom={i} variants={cardVariants} initial="initial" animate="animate" exit={{ opacity:0, x:60 }}
                  className="card-premium p-5" style={{ borderColor:'rgba(239,68,68,0.2)' }}>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.2)' }}>👤</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1.1rem', color:'#f1f5f9' }}>{c.name}</div>
                        <span style={{ fontSize:11, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans' }}>{c.time}</span>
                      </div>
                      <div style={{ fontSize:14, color:'#f87171', fontFamily:'DM Sans', fontWeight:600, marginBottom:8 }}>{c.condition}</div>
                      <div className="flex flex-wrap gap-3 mb-4">
                        <span className="flex items-center gap-1" style={{ fontSize:12, color:'rgba(255,255,255,0.5)', fontFamily:'DM Sans' }}><MapPin size={11} /> {c.location}</span>
                        <span className="flex items-center gap-1" style={{ fontSize:12, color:'rgba(255,255,255,0.5)', fontFamily:'DM Sans' }}><Activity size={11} /> Age {c.age} · {c.bloodGroup}</span>
                        <span className="flex items-center gap-1" style={{ fontSize:12, color:'rgba(255,255,255,0.5)', fontFamily:'DM Sans' }}><Clock size={11} /> ETA {c.eta}s</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div>
                          <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans', marginBottom:2 }}>Priority Score</div>
                          <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold"
                            style={{ background:`${pc(c.priorityScore)}18`, border:`2px solid ${pc(c.priorityScore)}`, color:pc(c.priorityScore), fontFamily:'Outfit', fontSize:15 }}>{c.priorityScore}</div>
                        </div>
                        <div className="flex gap-3 ml-auto">
                          <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.95 }} onClick={() => accept(c.id)}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold"
                            style={{ background:'rgba(16,185,129,0.15)', border:'1px solid rgba(16,185,129,0.3)', color:'#10b981', fontFamily:'DM Sans', fontSize:14, cursor:'pointer' }}>
                            <CheckCircle size={15} /> Accept
                          </motion.button>
                          <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.95 }} onClick={() => reject(c.id)}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold"
                            style={{ background:'rgba(239,68,68,0.12)', border:'1px solid rgba(239,68,68,0.25)', color:'#ef4444', fontFamily:'DM Sans', fontSize:14, cursor:'pointer' }}>
                            <XCircle size={15} /> Reject
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {accepted.length>0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1.1rem', color:'#f1f5f9' }}>Accepted</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background:'rgba(16,185,129,0.15)', color:'#10b981', fontFamily:'DM Sans' }}>{accepted.length}</span>
          </div>
          <div className="space-y-3">
            {accepted.map(c => (
              <div key={c.id} className="glass-card p-4 flex items-center gap-4" style={{ borderColor:'rgba(16,185,129,0.2)' }}>
                <CheckCircle size={20} color="#10b981" className="flex-shrink-0" />
                <div className="flex-1">
                  <div style={{ fontSize:14, fontWeight:600, color:'#e2e8f0', fontFamily:'DM Sans' }}>{c.name}</div>
                  <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)' }}>{c.condition} · {c.location}</div>
                </div>
                <span className="px-2 py-1 rounded-lg text-xs font-semibold" style={{ background:'rgba(16,185,129,0.12)', color:'#10b981', fontFamily:'DM Sans', border:'1px solid rgba(16,185,129,0.22)' }}>En Route</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
