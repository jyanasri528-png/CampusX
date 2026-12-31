import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, GraduationCap, ShieldCheck, UserCog } from 'lucide-react';
import CollegeBrand from '../components/CollegeBrand';
import PublicLayout from '../components/PublicLayout';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';

const ROLE_PRESETS = {
  admin: { label: 'Admin', email: 'admin@vishnu-demo.edu', pass: 'Admin@123', dest: '/admin' },
  student: { label: 'Student', email: 'student@vishnu-demo.edu', pass: 'Student@123', dest: '/student' },
  faculty: { label: 'Faculty', email: 'faculty@vishnu-demo.edu', pass: 'Faculty@123', dest: '/faculty' },
};

export default function LoginPage() {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState(ROLE_PRESETS.student.email);
  const [password, setPassword] = useState(ROLE_PRESETS.student.pass);
  const { loginAs } = useCollege();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const selectRole = (nextRole) => {
    setRole(nextRole);
    setEmail(ROLE_PRESETS[nextRole].email);
    setPassword(ROLE_PRESETS[nextRole].pass);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loginAs(role, email.trim());
    showToast(`Signed in as ${ROLE_PRESETS[role].label} (${email.trim()})`, 'success');
    navigate(ROLE_PRESETS[role].dest);
  };

  return (
    <PublicLayout>
      <div className="login-page">
        <div className="login-visual">
          <CollegeBrand inverse />
          <div style={{ position: 'relative', zIndex: 2, maxWidth: 460 }}>
            <h1 style={{ color: '#fff', fontSize: '2.35rem', marginBottom: 14 }}>
              Unified Campus Portal Login
            </h1>
            <p style={{ color: '#dce6ff', marginBottom: 24 }}>
              Access tailored dashboards for Administrators, Students, and Faculty at Vishnu Engineering College.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.92rem', color: '#ede9fe' }}>
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}><CheckCircle2 size={18} color="#c4b5fd" /> Real-time attendance &amp; exam analytics</span>
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}><CheckCircle2 size={18} color="#c4b5fd" /> Student profiles, timetables &amp; assignments</span>
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}><CheckCircle2 size={18} color="#c4b5fd" /> Fee management with printable receipts</span>
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}><CheckCircle2 size={18} color="#c4b5fd" /> Instant notices &amp; faculty gradebooks</span>
            </div>
          </div>
          <div style={{ position: 'relative', zIndex: 2, fontSize: '0.78rem', color: '#cbd5e1' }}>
            Demo credentials are pre-filled for quick presentation testing.
          </div>
        </div>

        <div className="login-form-side">
          <div className="login-card">
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Sign In</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: 4 }}>
              Choose your role to continue to Vishnu Engineering College ERP
            </p>

            <div className="role-selector" role="tablist">
              <button type="button" className={`role-option ${role === 'student' ? 'active' : ''}`} onClick={() => selectRole('student')}>
                <GraduationCap size={16} /> Student
              </button>
              <button type="button" className={`role-option ${role === 'faculty' ? 'active' : ''}`} onClick={() => selectRole('faculty')}>
                <UserCog size={16} /> Faculty
              </button>
              <button type="button" className={`role-option ${role === 'admin' ? 'active' : ''}`} onClick={() => selectRole('admin')}>
                <ShieldCheck size={16} /> Admin
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              <div className="form-group">
                <label className="form-label" htmlFor="email">College Email / User ID</label>
                <input id="email" type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="password">Password</label>
                <input id="password" type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 4 }}>
                Login as {ROLE_PRESETS[role].label}
              </button>
            </form>

            <div style={{ marginTop: 20, padding: 14, borderRadius: 'var(--radius-md)', background: 'var(--purple-50)', border: '1px dashed var(--purple-400)', fontSize: '0.8rem' }}>
              <strong style={{ display: 'block', marginBottom: 6 }}>Quick Demo Access:</strong>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="btn btn-outline btn-sm" onClick={() => { loginAs('admin'); navigate('/admin'); }}>Enter Admin</button>
                <button className="btn btn-outline btn-sm" onClick={() => { loginAs('student'); navigate('/student'); }}>Enter Student</button>
                <button className="btn btn-outline btn-sm" onClick={() => { loginAs('faculty'); navigate('/faculty'); }}>Enter Faculty</button>
              </div>
            </div>

            <p style={{ textAlign: 'center', fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 18 }}>
              <Link to="/" style={{ color: 'var(--purple-600)', fontWeight: 700 }}>← Back to College Home</Link>
            </p>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
