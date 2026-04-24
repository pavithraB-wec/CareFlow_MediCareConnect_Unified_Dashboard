import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, AlertTriangle, BedDouble, ClipboardList, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useHospitalAuth } from '../../context/HospitalAuthContext';
import { pageVariants, cardVariants } from '../../styles/theme';
import { MOCK_EMERGENCY_CASES, MOCK_BEDS, MOCK_PATIENT_QUEUE, MOCK_ADMISSIONS } from '../../services/hospitalService';

export default function HospitalDashboard() {
  const { doctor } = useHospitalAuth();
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);

  const totalBeds = Object.values(MOCK_BEDS).reduce((a,b) => a+b.total, 0);
  const occupiedBeds = Object.values(MOCK_BEDS).reduce((a,b) => a+b.occupied, 0);
  const availableBeds = totalBeds - occupiedBeds;
  const incoming = MOCK_EMERGENCY_CASES.filter(e => e.status === 'incoming');
  const waiting = MOCK_PATIENT_QUEUE.filter(p => p.status === 'waiting').length;
  const pendingAdmissions = MOCK_ADMISSIONS.filter(a => a.status === 'pending').length;

  const stats = [
    { label:'Patients Waiting', value:waiting, icon:Users, color:'#f59e0b', path:'/hospital/patients' },
    { label:'Emergency Alerts', value:incoming.length, icon:AlertTriangle, color:'#ef4444', path:'/hospital/emergency' },
    { label:'Available Beds', value:availableBeds, icon:BedDouble, color:'#10b981', path:'/hospital/beds' },
    { label:'Pending Admissions', value:pendingAdmissions, icon:ClipboardList, color:'#3b82f6', path:'/hospital/admissions' },
  ];

  return (
    <motion.div key="hosp-dash" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="p-4 md:p-8">
      <motion.div initial={{ opacity:0, y:-12 }} animate={{ opacity:1, y:0 }} className="flex items-center justify-between mb-8">
        <div>
          <div style={{ fontSize:13, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', marginBottom:2 }}>Hospital Dashboard Overview</div>
          <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.65rem', color:'#f1f5f9' }}>Welcome back, {doctor?.name || 'Dr. Smith'}!</h1>
          <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans', marginTop:4 }}>{doctor?.hospital} · {time.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}</div>
        </div>
        <motion.div animate={{ opacity:[1,0.4,1] }} transition={{ duration:2, repeat:Infinity }}
          className="flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{ background:'rgba(16,185,129,0.1)', border:'1px solid rgba(16,185,129,0.25)' }}>
          <div className="w-2 h-2 rounded-full" style={{ background:'#10b981' }} />
          <span style={{ fontSize:12, color:'#10b981', fontFamily:'DM Sans', fontWeight:600 }}>Live</span>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon:Icon, color, path }, i) => (
          <motion.div key={i} custom={i} variants={cardVariants} initial="initial" animate="animate" whileHover="hover" whileTap="tap"
            onClick={() => navigate(path)} className="card-premium p-5 cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background:`${color}18`, border:`1px solid ${color}28` }}>
                <Icon size={20} color={color} />
              </div>
              {label==='Emergency Alerts' && value>0 && (
                <motion.div animate={{ scale:[1,1.15,1] }} transition={{ duration:1.2, repeat:Infinity }}
                  className="w-2.5 h-2.5 rounded-full" style={{ background:'#ef4444', boxShadow:'0 0 8px #ef4444' }} />
              )}
            </div>
            <div style={{ fontSize:'2rem', fontWeight:900, fontFamily:'Outfit', color:'#f1f5f9', lineHeight:1 }}>{value}</div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', marginTop:4 }}>{label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-2 card-premium p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background:'rgba(239,68,68,0.14)', border:'1px solid rgba(239,68,68,0.28)' }}><AlertTriangle size={16} color="#ef4444" /></div>
              <span style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1rem', color:'#f1f5f9' }}>Emergency Panel</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background:'rgba(239,68,68,0.15)', color:'#ef4444', fontFamily:'DM Sans' }}>Real-Time</span>
            </div>
            <button onClick={() => navigate('/hospital/emergency')} style={{ fontSize:12, color:'#3b82f6', background:'none', border:'none', cursor:'pointer', fontFamily:'DM Sans' }}>View all →</button>
          </div>
          <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans', marginBottom:12 }}>Incoming Cases: {incoming.length}</div>
          <div className="space-y-3">
            {incoming.map((c,i) => (
              <motion.div key={c.id} initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0, transition:{ delay:i*0.1 } }}
                className="flex items-center gap-3 p-3 rounded-xl" style={{ background:'rgba(239,68,68,0.06)', border:'1px solid rgba(239,68,68,0.15)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background:'rgba(239,68,68,0.12)' }}>👤</div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontFamily:'DM Sans', fontWeight:600, fontSize:14, color:'#f1f5f9' }}>{c.name}</div>
                  <div style={{ fontSize:12, color:'rgba(255,255,255,0.45)' }}>{c.condition} · Age {c.age}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
                    style={{ background:`radial-gradient(circle,${c.priorityScore>90?'#ef444422':'#f59e0b22'},transparent)`, border:`2px solid ${c.priorityScore>90?'#ef4444':'#f59e0b'}`, color:c.priorityScore>90?'#ef4444':'#f59e0b', fontFamily:'Outfit', fontSize:13 }}>{c.priorityScore}</div>
                  <div className="text-center">
                    <div style={{ fontSize:10, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans' }}>ETA</div>
                    <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:13, color:'#e2e8f0' }}>{c.eta}s</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }} onClick={() => navigate('/hospital/emergency')}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold"
              style={{ background:'rgba(16,185,129,0.12)', border:'1px solid rgba(16,185,129,0.28)', color:'#10b981', fontFamily:'DM Sans', fontSize:13, cursor:'pointer' }}>
              <CheckCircle size={14} /> Accept
            </motion.button>
            <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold"
              style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.2)', color:'#ef4444', fontFamily:'DM Sans', fontSize:13, cursor:'pointer' }}>
              <XCircle size={14} /> Manage
            </motion.button>
          </div>
        </div>

        <div className="card-premium p-5">
          <div className="flex items-center justify-between mb-4">
            <span style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1rem', color:'#f1f5f9' }}>Patient Queue</span>
            <button onClick={() => navigate('/hospital/patients')} style={{ fontSize:12, color:'#3b82f6', background:'none', border:'none', cursor:'pointer', fontFamily:'DM Sans' }}>View all →</button>
          </div>
          <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)', fontFamily:'DM Sans', marginBottom:10 }}>OPD List</div>
          <div className="space-y-2">
            {MOCK_PATIENT_QUEUE.slice(0,4).map((p,i) => (
              <motion.div key={p.id} initial={{ opacity:0 }} animate={{ opacity:1, transition:{ delay:i*0.08 } }}
                className="flex items-center gap-3 p-2.5 rounded-xl" style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0" style={{ background:'rgba(255,255,255,0.06)' }}>👤</div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontSize:13, fontWeight:600, color:'#e2e8f0', fontFamily:'DM Sans' }}>{p.name}</div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)' }}>{p.time}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs"
                  style={{ background:p.priority==='cancer'?'rgba(168,85,247,0.15)':p.priority==='high'?'rgba(239,68,68,0.12)':'rgba(16,185,129,0.1)', color:p.priority==='cancer'?'#c084fc':p.priority==='high'?'#ef4444':'#10b981', fontFamily:'DM Sans', fontWeight:600, fontSize:10 }}>
                  {p.token}
                </span>
              </motion.div>
            ))}
          </div>
          <motion.button whileHover={{ scale:1.01 }} whileTap={{ scale:0.97 }} onClick={() => navigate('/hospital/patients')}
            className="w-full py-2.5 rounded-xl mt-3 font-semibold"
            style={{ background:'rgba(59,130,246,0.1)', border:'1px solid rgba(59,130,246,0.22)', color:'#60a5fa', fontFamily:'DM Sans', fontSize:13, cursor:'pointer' }}>
            Update Status
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-premium p-5">
          <div className="flex items-center justify-between mb-4">
            <span style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1rem', color:'#f1f5f9' }}>Bed Management</span>
            <button onClick={() => navigate('/hospital/beds')} style={{ fontSize:12, color:'#3b82f6', background:'none', border:'none', cursor:'pointer', fontFamily:'DM Sans' }}>Manage →</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(MOCK_BEDS).map(([key,val],i) => {
              const colors = {icu:'#ef4444',general:'#3b82f6',emergency:'#f59e0b',pediatric:'#10b981'};
              const c = colors[key];
              return (
                <div key={key} className="p-3 rounded-xl" style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:'DM Sans', marginBottom:4 }}>{val.ward}</div>
                  <div style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1.3rem', color:'#f1f5f9' }}>{val.occupied}<span style={{ fontSize:13, fontWeight:500, color:'rgba(255,255,255,0.4)' }}>/{val.total}</span></div>
                  <div className="w-full rounded-full mt-2" style={{ height:4, background:'rgba(255,255,255,0.08)' }}>
                    <div className="h-full rounded-full" style={{ width:`${(val.occupied/val.total)*100}%`, background:c }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card-premium p-5">
          <div className="flex items-center justify-between mb-4">
            <span style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1rem', color:'#f1f5f9' }}>Admissions Manager</span>
            <button onClick={() => navigate('/hospital/admissions')} style={{ fontSize:12, color:'#3b82f6', background:'none', border:'none', cursor:'pointer', fontFamily:'DM Sans' }}>View all →</button>
          </div>
          <div className="space-y-3">
            {MOCK_ADMISSIONS.slice(0,3).map((a,i) => (
              <motion.div key={a.id} initial={{ opacity:0 }} animate={{ opacity:1, transition:{ delay:i*0.07 } }}
                className="flex items-center gap-3 p-3 rounded-xl" style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background:'rgba(255,255,255,0.06)' }}>👤</div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontSize:13, fontWeight:600, color:'#e2e8f0', fontFamily:'DM Sans' }}>{a.name} <span style={{ color:'rgba(255,255,255,0.4)', fontWeight:400 }}>· {a.age}</span></div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)' }}>Blood: {a.bloodGroup}{a.room&&` · ${a.room}`}</div>
                </div>
                <span className="px-2 py-1 rounded-lg text-xs font-semibold"
                  style={{ background:a.status==='approved'?'rgba(16,185,129,0.12)':'rgba(245,158,11,0.12)', color:a.status==='approved'?'#10b981':'#f59e0b', fontFamily:'DM Sans', border:`1px solid ${a.status==='approved'?'rgba(16,185,129,0.22)':'rgba(245,158,11,0.22)'}` }}>
                  {a.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
