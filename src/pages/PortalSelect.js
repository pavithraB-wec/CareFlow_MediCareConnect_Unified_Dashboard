import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { pageVariants } from '../styles/theme';

export default function PortalSelect() {
  const navigate = useNavigate();

  return (
    <motion.div
      key="portal-select"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center mb-14"
      >
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-5"
          style={{
            background: 'linear-gradient(135deg,#00bcd4,#006064)',
            boxShadow: '0 0 48px rgba(0,188,212,0.4)',
          }}
        >
          🏥
        </div>
        <h1
          className="gradient-text"
          style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: '2.2rem', textAlign: 'center' }}
        >
          CareFlow
        </h1>
        <div style={{ fontFamily: 'DM Sans', fontSize: 14, color: 'rgba(255,255,255,0.38)', marginTop: 6, textAlign: 'center' }}>
          MediCareConnect · India's Unified Health Platform
        </div>
      </motion.div>

      {/* Portal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {/* Patient Portal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/login')}
          className="card-premium p-8 cursor-pointer flex flex-col items-center text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(0,188,212,0.07) 0%, rgba(0,96,100,0.04) 100%)',
            borderColor: 'rgba(0,188,212,0.2)',
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5"
            style={{ background: 'linear-gradient(135deg,#00bcd4,#006064)', boxShadow: '0 0 28px rgba(0,188,212,0.38)' }}
          >
            🧑‍⚕️
          </div>
          <h2 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.25rem', color: '#f1f5f9', marginBottom: 8 }}>
            Patient Portal
          </h2>
          <p style={{ fontFamily: 'DM Sans', fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, marginBottom: 20 }}>
            Book appointments, track admissions, view prescriptions & emergency SOS
          </p>
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {['📅 Appointments', '🚨 Emergency', '💊 Prescriptions', '📷 QR Health ID'].map(tag => (
              <span key={tag} className="px-2.5 py-1 rounded-lg text-xs"
                style={{ background: 'rgba(0,188,212,0.1)', color: '#67e8f9', fontFamily: 'DM Sans', border: '1px solid rgba(0,188,212,0.18)' }}>
                {tag}
              </span>
            ))}
          </div>
          <div
            className="w-full py-3 rounded-xl font-bold text-sm"
            style={{ background: 'linear-gradient(135deg,#00bcd4,#006064)', color: '#fff', fontFamily: 'DM Sans', boxShadow: '0 4px 18px rgba(0,188,212,0.35)' }}
          >
            Enter Patient Portal →
          </div>
        </motion.div>

        {/* Hospital Portal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.25 } }}
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/hospital/login')}
          className="card-premium p-8 cursor-pointer flex flex-col items-center text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(59,130,246,0.07) 0%, rgba(30,58,138,0.04) 100%)',
            borderColor: 'rgba(59,130,246,0.2)',
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5"
            style={{ background: 'linear-gradient(135deg,#3b82f6,#1e3a8a)', boxShadow: '0 0 28px rgba(59,130,246,0.38)' }}
          >
            🏥
          </div>
          <h2 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.25rem', color: '#f1f5f9', marginBottom: 8 }}>
            Hospital Dashboard
          </h2>
          <p style={{ fontFamily: 'DM Sans', fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, marginBottom: 20 }}>
            Manage emergency cases, beds, patient queue, admissions & prescriptions
          </p>
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {['🚨 Emergency Panel', '🛏️ Bed Mgmt', '👥 Queue', '💊 Prescriptions'].map(tag => (
              <span key={tag} className="px-2.5 py-1 rounded-lg text-xs"
                style={{ background: 'rgba(59,130,246,0.1)', color: '#93c5fd', fontFamily: 'DM Sans', border: '1px solid rgba(59,130,246,0.18)' }}>
                {tag}
              </span>
            ))}
          </div>
          <div
            className="w-full py-3 rounded-xl font-bold text-sm"
            style={{ background: 'linear-gradient(135deg,#3b82f6,#1e3a8a)', color: '#fff', fontFamily: 'DM Sans', boxShadow: '0 4px 18px rgba(59,130,246,0.35)' }}
          >
            Enter Hospital Portal →
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.4 } }}
        style={{ marginTop: 40, fontSize: 12, color: 'rgba(255,255,255,0.2)', fontFamily: 'DM Sans', textAlign: 'center' }}
      >
        CareFlow MediCareConnect v2.0 · Built for India's Healthcare
      </motion.div>
    </motion.div>
  );
}
