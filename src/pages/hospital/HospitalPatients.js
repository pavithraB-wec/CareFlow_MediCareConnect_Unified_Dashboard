import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Clock, CheckCircle } from 'lucide-react';
import { pageVariants } from '../../styles/theme';
import { MOCK_PATIENT_QUEUE } from '../../services/hospitalService';

export default function HospitalPatients() {
  const [queue, setQueue] = useState(MOCK_PATIENT_QUEUE);
  const [filter, setFilter] = useState('all');
  const callNext = (id) => setQueue(prev => prev.map(p => p.id===id?{...p,status:'in-progress'}:p));
  const complete = (id) => setQueue(prev => prev.map(p => p.id===id?{...p,status:'done'}:p));
  const filtered = filter==='all'?queue:queue.filter(p => p.priority===filter||p.status===filter);
  const pb = (priority) => priority==='cancer'?{bg:'rgba(168,85,247,0.15)',color:'#c084fc',label:'Cancer',border:'rgba(168,85,247,0.28)'}:priority==='high'?{bg:'rgba(239,68,68,0.12)',color:'#f87171',label:'High',border:'rgba(239,68,68,0.25)'}:{bg:'rgba(16,185,129,0.1)',color:'#34d399',label:'Normal',border:'rgba(16,185,129,0.2)'};
  const sb = (status) => status==='in-progress'?{bg:'rgba(59,130,246,0.12)',color:'#60a5fa',label:'In Progress'}:status==='done'?{bg:'rgba(16,185,129,0.12)',color:'#10b981',label:'Done'}:{bg:'rgba(245,158,11,0.1)',color:'#fbbf24',label:'Waiting'};

  return (
    <motion.div key="hosp-patients" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="p-4 md:p-8 max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background:'rgba(245,158,11,0.14)', border:'1px solid rgba(245,158,11,0.28)' }}><Users size={20} color="#f59e0b" /></div>
        <div>
          <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.5rem', color:'#f1f5f9' }}>Patient Queue</h1>
          <div style={{ fontSize:12, color:'rgba(255,255,255,0.38)', fontFamily:'DM Sans' }}>OPD List · Cancer Priority List · Time Slots</div>
        </div>
      </div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {['all','cancer','high','waiting','in-progress'].map(f => (
          <motion.button key={f} whileTap={{ scale:0.95 }} onClick={() => setFilter(f)}
            className="px-4 py-2 rounded-xl text-sm font-medium"
            style={{ background:filter===f?'rgba(59,130,246,0.15)':'rgba(255,255,255,0.04)', border:`1px solid ${filter===f?'rgba(59,130,246,0.35)':'rgba(255,255,255,0.08)'}`, color:filter===f?'#60a5fa':'rgba(255,255,255,0.45)', fontFamily:'DM Sans', cursor:'pointer', textTransform:'capitalize' }}>
            {f==='all'?'All Patients':f}
          </motion.button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[{l:'Waiting',v:queue.filter(p=>p.status==='waiting').length,c:'#f59e0b'},{l:'In Progress',v:queue.filter(p=>p.status==='in-progress').length,c:'#3b82f6'},{l:'Cancer Priority',v:queue.filter(p=>p.priority==='cancer').length,c:'#c084fc'}].map((s,i) => (
          <div key={i} className="card-premium p-4 text-center">
            <div style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.8rem', color:s.c }}>{s.v}</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans' }}>{s.l}</div>
          </div>
        ))}
      </div>
      <AnimatePresence>
        <div className="space-y-3">
          {filtered.map((p,i) => {
            const b = pb(p.priority); const s = sb(p.status);
            return (
              <motion.div key={p.id} layout initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0, transition:{ delay:i*0.06 } }} exit={{ opacity:0, x:40 }} className="card-premium p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0" style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)' }}>👤</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1rem', color:'#f1f5f9' }}>{p.name}</span>
                      <span style={{ fontSize:12, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans' }}>Age {p.age}</span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background:b.bg, color:b.color, border:`1px solid ${b.border}`, fontFamily:'DM Sans' }}>{b.label}</span>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span style={{ fontSize:12, color:'rgba(255,255,255,0.45)', fontFamily:'DM Sans' }}>{p.condition}</span>
                      <span className="flex items-center gap-1" style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans' }}><Clock size={11} /> {p.time}</span>
                      <span style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans' }}>Token: <strong style={{ color:'#60a5fa' }}>{p.token}</strong></span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="px-2 py-1 rounded-lg text-xs font-semibold" style={{ background:s.bg, color:s.color, fontFamily:'DM Sans' }}>{s.label}</span>
                    {p.status==='waiting' && <motion.button whileTap={{ scale:0.95 }} onClick={() => callNext(p.id)} className="px-3 py-1.5 rounded-xl text-xs font-semibold" style={{ background:'rgba(59,130,246,0.15)', border:'1px solid rgba(59,130,246,0.28)', color:'#60a5fa', fontFamily:'DM Sans', cursor:'pointer' }}>Call In</motion.button>}
                    {p.status==='in-progress' && <motion.button whileTap={{ scale:0.95 }} onClick={() => complete(p.id)} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold" style={{ background:'rgba(16,185,129,0.12)', border:'1px solid rgba(16,185,129,0.25)', color:'#10b981', fontFamily:'DM Sans', cursor:'pointer' }}><CheckCircle size={11} /> Done</motion.button>}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </AnimatePresence>
    </motion.div>
  );
}
