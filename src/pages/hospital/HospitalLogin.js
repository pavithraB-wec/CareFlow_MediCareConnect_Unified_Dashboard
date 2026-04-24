import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useHospitalAuth } from '../../context/HospitalAuthContext';
import { pageVariants } from '../../styles/theme';

export default function HospitalLogin() {
  const { login, authError, setAuthError } = useHospitalAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const ok = login(email, password);
    setLoading(false);
    if (ok) navigate('/hospital/dashboard');
  };

  return (
    <motion.div key="hospital-login" variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-3xl flex items-center justify-center text-3xl mb-4"
            style={{ background:'linear-gradient(135deg,#3b82f6,#1e3a8a)', boxShadow:'0 0 32px rgba(59,130,246,0.4)' }}>🏥</div>
          <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:'1.8rem', background:'linear-gradient(135deg,#60a5fa,#3b82f6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>HospitalCare Flow</h1>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.38)', fontFamily:'DM Sans', marginTop:4 }}>Doctor & Admin Portal</p>
        </motion.div>
        <div className="auth-card p-8 shadow-2xl">
          <h2 style={{ fontFamily:'Outfit', fontWeight:800, fontSize:'1.35rem', color:'#f1f5f9', marginBottom:6 }}>Hospital Staff Login</h2>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.38)', fontFamily:'DM Sans', marginBottom:24 }}>Access the hospital management dashboard</p>
          <div className="flex items-center gap-2 p-3 rounded-xl mb-5" style={{ background:'rgba(59,130,246,0.08)', border:'1px solid rgba(59,130,246,0.2)' }}>
            <AlertCircle size={14} color="#60a5fa" />
            <span style={{ fontSize:12, color:'rgba(96,165,250,0.9)', fontFamily:'DM Sans' }}>Demo: <strong>doctor@hospital.in</strong> / <strong>Doc@123</strong></span>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label-sm" style={{ display:'block', marginBottom:7 }}>Email</label>
              <div className="relative">
                <Mail size={15} color="rgba(255,255,255,0.3)" style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
                <input type="email" required className="input-modern" style={{ paddingLeft:38 }} placeholder="doctor@hospital.in"
                  value={email} onChange={e => { setEmail(e.target.value); setAuthError(''); }} />
              </div>
            </div>
            <div>
              <label className="label-sm" style={{ display:'block', marginBottom:7 }}>Password</label>
              <div className="relative">
                <Lock size={15} color="rgba(255,255,255,0.3)" style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
                <input type={showPw?'text':'password'} required className="input-modern" style={{ paddingLeft:38, paddingRight:42 }} placeholder="••••••••"
                  value={password} onChange={e => { setPassword(e.target.value); setAuthError(''); }} />
                <button type="button" onClick={() => setShowPw(v=>!v)}
                  style={{ position:'absolute', right:14, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer' }}>
                  {showPw?<EyeOff size={15} color="rgba(255,255,255,0.38)" />:<Eye size={15} color="rgba(255,255,255,0.38)" />}
                </button>
              </div>
            </div>
            {authError && (
              <motion.div initial={{ opacity:0, y:-6 }} animate={{ opacity:1, y:0 }} className="flex items-center gap-2 p-3 rounded-xl"
                style={{ background:'rgba(239,68,68,0.09)', border:'1px solid rgba(239,68,68,0.25)' }}>
                <AlertCircle size={14} color="#f87171" />
                <span style={{ fontSize:12, color:'#f87171', fontFamily:'DM Sans' }}>{authError}</span>
              </motion.div>
            )}
            <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }} type="submit" disabled={loading}
              className="w-full py-4 mt-2 rounded-2xl font-bold"
              style={{ background:'linear-gradient(135deg,#3b82f6,#1e3a8a)', border:'none', color:'#fff', fontFamily:'Outfit', fontSize:15, cursor:'pointer', boxShadow:'0 4px 22px rgba(59,130,246,0.38)', opacity:loading?0.8:1 }}>
              {loading ? '...' : 'Enter Dashboard →'}
            </motion.button>
          </form>
          <div style={{ textAlign:'center', marginTop:20 }}>
            <Link to="/login" style={{ color:'#00bcd4', fontSize:13, fontFamily:'DM Sans', textDecoration:'none' }}>← Patient Portal</Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
