import React, { createContext, useContext, useState, useCallback } from 'react';
import { HOSPITAL_USER } from '../services/hospitalService';
const HospitalAuthContext = createContext(null);
export function HospitalAuthProvider({ children }) {
  const [doctor, setDoctor] = useState(() => { try { const s = sessionStorage.getItem('cf_doctor'); return s ? JSON.parse(s) : null; } catch { return null; } });
  const [authError, setAuthError] = useState('');
  const login = useCallback((email, password) => {
    if (email === HOSPITAL_USER.email && password === HOSPITAL_USER.password) { setDoctor(HOSPITAL_USER); sessionStorage.setItem('cf_doctor', JSON.stringify(HOSPITAL_USER)); setAuthError(''); return true; }
    setAuthError('Invalid credentials. Try: doctor@hospital.in / Doc@123'); return false;
  }, []);
  const logout = useCallback(() => { setDoctor(null); sessionStorage.removeItem('cf_doctor'); }, []);
  return <HospitalAuthContext.Provider value={{ doctor, login, logout, authError, setAuthError }}>{children}</HospitalAuthContext.Provider>;
}
export function useHospitalAuth() { const ctx = useContext(HospitalAuthContext); if (!ctx) throw new Error('useHospitalAuth must be inside HospitalAuthProvider'); return ctx; }
