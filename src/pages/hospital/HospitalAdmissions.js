import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, CheckCircle, XCircle, BedDouble } from 'lucide-react';
import { pageVariants } from '../../styles/theme';
import { MOCK_ADMISSIONS } from '../../services/hospitalService';

export default function HospitalAdmissions() {
  const [admissions, setAdmissions] = useState(MOCK_ADMISSIONS);
  const [assignRoom, setAssignRoom] = useState({});
  const approve = (id) => { const room = assignRoom[id]||`Room ${Math.floor(100+Math.random()*300)}`; setAdmissions(prev => prev.map(a => a.id===id?{...a,status:'approved',room}:a)); };
  const reject = (id) => setAdmissions(prev => prev.filter(a => a.id!==id));
  const pending = admissions.filter(a => a.status==='pending');
  const approved = admissions.filter(a => a.status==='approved');

  return (
    <motion.div key="hosp-admissions" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="p-4 md:p-8 max-w-4xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background:'rgba(59,130,246,0.14)', border:'1px solid rgba(59,130,246,0.28)' }}><ClipboardList size={20} color="#3b82f6" /></div>
        <div>
          <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.5rem', color:'#f1f5f9' }}>Admissions Manager</h1>
          <div style={{ fontSize:12, color:'rgba(255,255,255,0.38)', fontFamily:'DM Sans' }}>Approve admissions · Assign beds · Track patients</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[{l:'Pending',v:pending.length,c:'#f59e0b'},{l:'Approved',v:approved.length,c:'#10b981'},{l:'Total',v:admissions.length,c:'#3b82f6'}].map((s,i) => (
          <div key={i} className="card-premium p-4 text-center">
            <div style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.8rem', color:s.c }}>{s.v}</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans' }}>{s.l}</div>
          </div>
        ))}
      </div>
      {pending.length>0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1.1rem', color:'#f1f5f9' }}>Pending Approval</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background:'rgba(245,158,11,0.15)', color:'#f59e0b', fontFamily:'DM Sans' }}>{pending.length}</span>
          </div>
          <AnimatePresence>
            <div className="space-y-4">
              {pending.map((a,i) => (
                <motion.div key={a.id} layout initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0, transition:{ delay:i*0.07 } }} exit={{ opacity:0, x:50 }} className="card-premium p-5" style={{ borderColor:'rgba(245,158,11,0.2)' }}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0" style={{ background:'rgba(245,158,11,0.1)' }}>👤</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1rem', color:'#f1f5f9' }}>{a.name}</span>
                        <span style={{ fontSize:12, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans' }}>Age {a.age}</span>
                      </div>
                      <div style={{ fontSize:13, color:'rgba(255,255,255,0.5)', fontFamily:'DM Sans', marginBottom:4 }}>{a.condition}</div>
                      <div className="flex gap-3 flex-wrap" style={{ fontSize:12, fontFamily:'DM Sans', color:'rgba(255,255,255,0.4)' }}>
                        <span>Blood: <strong style={{ color:'#f87171' }}>{a.bloodGroup}</strong></span>
                        <span>Requested: {a.requestTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4 items-center">
                    <input type="text" placeholder="Assign room (e.g. Room 204)" className="input-modern flex-1" style={{ fontSize:13 }}
                      value={assignRoom[a.id]||''} onChange={e => setAssignRoom(prev => ({...prev,[a.id]:e.target.value}))} />
                    <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.95 }} onClick={() => approve(a.id)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold"
                      style={{ background:'rgba(16,185,129,0.15)', border:'1px solid rgba(16,185,129,0.28)', color:'#10b981', fontFamily:'DM Sans', fontSize:13, cursor:'pointer', whiteSpace:'nowrap' }}>
                      <CheckCircle size={14} /> Approve
                    </motion.button>
                    <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.95 }} onClick={() => reject(a.id)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold"
                      style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.22)', color:'#f87171', fontFamily:'DM Sans', fontSize:13, cursor:'pointer' }}>
                      <XCircle size={14} /> Reject
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </div>
      )}
      {approved.length>0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1.1rem', color:'#f1f5f9' }}>Admitted Patients</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background:'rgba(16,185,129,0.15)', color:'#10b981', fontFamily:'DM Sans' }}>{approved.length}</span>
          </div>
          <div className="space-y-3">
            {approved.map((a,i) => (
              <motion.div key={a.id} initial={{ opacity:0 }} animate={{ opacity:1, transition:{ delay:i*0.07 } }} className="glass-card p-4 flex items-center gap-4" style={{ borderColor:'rgba(16,185,129,0.2)' }}>
                <CheckCircle size={20} color="#10b981" className="flex-shrink-0" />
                <div className="flex-1">
                  <div style={{ fontSize:14, fontWeight:600, color:'#e2e8f0', fontFamily:'DM Sans' }}>{a.name} <span style={{ color:'rgba(255,255,255,0.4)', fontWeight:400 }}>· Age {a.age}</span></div>
                  <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)' }}>{a.condition}</div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5" style={{ fontSize:13, color:'#60a5fa', fontFamily:'DM Sans', fontWeight:600 }}><BedDouble size={13} /> {a.room}</div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)', marginTop:2 }}>{a.bloodGroup}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
