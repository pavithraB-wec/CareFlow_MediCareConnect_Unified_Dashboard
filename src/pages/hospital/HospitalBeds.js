import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BedDouble, Plus, Minus, RefreshCw } from 'lucide-react';
import { pageVariants } from '../../styles/theme';
import { MOCK_BEDS } from '../../services/hospitalService';

export default function HospitalBeds() {
  const [beds, setBeds] = useState(MOCK_BEDS);
  const update = (ward, d) => setBeds(prev => ({ ...prev, [ward]: { ...prev[ward], occupied: Math.max(0, Math.min(prev[ward].total, prev[ward].occupied+d)) } }));
  const totalAll = Object.values(beds).reduce((a,b) => a+b.total, 0);
  const occAll = Object.values(beds).reduce((a,b) => a+b.occupied, 0);
  const pct = Math.round((occAll/totalAll)*100);
  const clrs = {icu:'#ef4444',general:'#3b82f6',emergency:'#f59e0b',pediatric:'#10b981'};
  const icns = {icu:'🚨',general:'🏥',emergency:'⚡',pediatric:'👶'};

  return (
    <motion.div key="hosp-beds" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="p-4 md:p-8 max-w-4xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background:'rgba(59,130,246,0.14)', border:'1px solid rgba(59,130,246,0.28)' }}><BedDouble size={20} color="#3b82f6" /></div>
        <div>
          <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.5rem', color:'#f1f5f9' }}>Bed Management</h1>
          <div style={{ fontSize:12, color:'rgba(255,255,255,0.38)', fontFamily:'DM Sans' }}>ICU & General Beds · Update status manually</div>
        </div>
      </div>
      <div className="card-premium p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <span style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1rem', color:'#f1f5f9' }}>Overall Capacity</span>
          <span style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1.5rem', color:pct>80?'#ef4444':pct>60?'#f59e0b':'#10b981' }}>{pct}%</span>
        </div>
        <div className="w-full rounded-full mb-4" style={{ height:10, background:'rgba(255,255,255,0.07)' }}>
          <motion.div animate={{ width:`${pct}%` }} transition={{ duration:0.8, ease:'easeOut' }} className="h-full rounded-full"
            style={{ background:pct>80?'linear-gradient(90deg,#ef4444,#f97316)':pct>60?'linear-gradient(90deg,#f59e0b,#fbbf24)':'linear-gradient(90deg,#10b981,#34d399)' }} />
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          {[{l:'Total Beds',v:totalAll,c:'#f1f5f9'},{l:'Occupied',v:occAll,c:'#f59e0b'},{l:'Available',v:totalAll-occAll,c:'#10b981'}].map((s,i) => (
            <div key={i}>
              <div style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.8rem', color:s.c }}>{s.v}</div>
              <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(beds).map(([key,val],i) => {
          const color = clrs[key]; const avail = val.total-val.occupied; const wp = Math.round((val.occupied/val.total)*100);
          return (
            <motion.div key={key} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0, transition:{ delay:i*0.08 } }} className="card-premium p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background:`${color}14`, border:`1px solid ${color}28` }}>{icns[key]}</div>
                  <div>
                    <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:'1rem', color:'#f1f5f9' }}>{val.ward}</div>
                    <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans' }}>Ward</div>
                  </div>
                </div>
                <div style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1.5rem', color }}>{val.occupied}<span style={{ fontSize:14, fontWeight:500, color:'rgba(255,255,255,0.4)' }}>/{val.total}</span></div>
              </div>
              <div className="w-full rounded-full mb-4" style={{ height:6, background:'rgba(255,255,255,0.08)' }}>
                <motion.div animate={{ width:`${wp}%` }} transition={{ duration:0.6 }} className="h-full rounded-full" style={{ background:color, boxShadow:`0 0 8px ${color}44` }} />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  <div className="flex items-center gap-1.5" style={{ fontSize:12, color:'#f59e0b', fontFamily:'DM Sans' }}><div className="w-2 h-2 rounded-full" style={{ background:'#f59e0b' }} />Occupied: {val.occupied}</div>
                  <div className="flex items-center gap-1.5" style={{ fontSize:12, color:'#10b981', fontFamily:'DM Sans' }}><div className="w-2 h-2 rounded-full" style={{ background:'#10b981' }} />Free: {avail}</div>
                </div>
                <div className="flex gap-2">
                  <motion.button whileTap={{ scale:0.9 }} onClick={() => update(key,-1)} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background:'rgba(16,185,129,0.12)', border:'1px solid rgba(16,185,129,0.22)', cursor:'pointer' }}><Minus size={14} color="#10b981" /></motion.button>
                  <motion.button whileTap={{ scale:0.9 }} onClick={() => update(key,1)} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background:'rgba(239,68,68,0.12)', border:'1px solid rgba(239,68,68,0.22)', cursor:'pointer' }}><Plus size={14} color="#ef4444" /></motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl mt-6 font-semibold"
        style={{ background:'rgba(59,130,246,0.1)', border:'1px solid rgba(59,130,246,0.22)', color:'#60a5fa', fontFamily:'DM Sans', fontSize:14, cursor:'pointer' }}>
        <RefreshCw size={15} /> Update All Bed Status
      </motion.button>
    </motion.div>
  );
}
