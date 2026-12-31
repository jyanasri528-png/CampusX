import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Building2,
  CalendarClock,
  ClipboardCheck,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCog,
  Users,
  Wallet,
} from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import { DEPARTMENTS } from '../data/seedData';
import { useCollege } from '../context/CollegeContext';

export default function HomePage() {
  const { students, faculty, announcements } = useCollege();
  const avgAttendance = students.length
    ? Math.round(students.reduce((sum, s) => sum + Number(s.attendancePct || 0), 0) / students.length)
    : 88;

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="anim-up">
            <div className="hero-pill">
              <Sparkles size={15} /> Vishnu Engineering College • Digital Campus Portal
            </div>
            <h1>
              Welcome to <span>Vishnu Engineering College</span>
            </h1>
            <p className="hero-lead">
              A unified, modern College Management System connecting Administrators, Faculty, and Students — from live attendance and examination results to timetables, assignments, and fee management.
            </p>
            <div className="hero-btns">
              <Link to="/login" className="btn btn-light btn-lg">
                Sign In to Portal <ArrowRight size={18} />
              </Link>
              <Link to="/admin" className="btn btn-glass btn-lg">
                Explore Admin Dashboard
              </Link>
            </div>
            <div className="hero-metrics">
              <div className="hero-metric">
                <strong>{students.length}+</strong>
                <span>Active Students (Demo)</span>
              </div>
              <div className="hero-metric">
                <strong>{faculty.length}+</strong>
                <span>Faculty Members</span>
              </div>
              <div className="hero-metric">
                <strong>{DEPARTMENTS.length}</strong>
                <span>Departments</span>
              </div>
              <div className="hero-metric">
                <strong>{avgAttendance}%</strong>
                <span>Avg. Attendance</span>
              </div>
            </div>
          </div>

          {/* Quick Portal Access Panel */}
          <div className="hero-panel anim-up anim-d1">
            <div className="hero-panel-title">
              <span>Quick Portal Access</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>3 Portals</span>
            </div>

            <Link to="/admin" className="quick-portal-card">
              <div className="quick-portal-icon" style={{ background: 'linear-gradient(135deg,#6d28d9,#4f46e5)' }}>
                <ShieldCheck size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <strong style={{ display: 'block', fontSize: '0.96rem' }}>Admin Dashboard</strong>
                <span style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>Students, Faculty, Fees &amp; Analytics</span>
              </div>
              <ArrowRight size={17} />
            </Link>

            <Link to="/student" className="quick-portal-card">
              <div className="quick-portal-icon" style={{ background: 'linear-gradient(135deg,#0284c7,#2563eb)' }}>
                <GraduationCap size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <strong style={{ display: 'block', fontSize: '0.96rem' }}>Student Dashboard</strong>
                <span style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>Results, Timetable, Fees &amp; Assignments</span>
              </div>
              <ArrowRight size={17} />
            </Link>

            <Link to="/faculty" className="quick-portal-card">
              <div className="quick-portal-icon" style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                <UserCog size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <strong style={{ display: 'block', fontSize: '0.96rem' }}>Faculty Dashboard</strong>
                <span style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>Attendance, Marks &amp; Assignments</span>
              </div>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Access Modules Grid */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">All-In-One Academic Suite</div>
              <h2>Quick Access Modules</h2>
              <p className="section-desc">Jump straight into every management page inside the Vishnu Engineering College portal.</p>
            </div>
          </div>
          <div className="grid-4">
            {[
              { to: '/students', icon: Users, title: 'Student Management', desc: 'Profiles, admissions & records', color: '#6d28d9', bg: 'var(--purple-100)' },
              { to: '/faculty-management', icon: UserCog, title: 'Faculty Management', desc: 'Departments & subject load', color: '#2563eb', bg: 'var(--info-bg)' },
              { to: '/attendance', icon: ClipboardCheck, title: 'Attendance', desc: 'Mark & track daily presence', color: '#059669', bg: 'var(--success-bg)' },
              { to: '/results', icon: Award, title: 'Exam Results', desc: 'Marks, grades & transcripts', color: '#d97706', bg: 'var(--warning-bg)' },
              { to: '/timetable', icon: CalendarClock, title: 'Timetable', desc: 'Weekly department schedules', color: '#7c3aed', bg: 'var(--purple-100)' },
              { to: '/fees', icon: Wallet, title: 'Fee Management', desc: 'Payments, dues & receipts', color: '#0284c7', bg: 'var(--info-bg)' },
              { to: '/assignments', icon: BookOpen, title: 'Assignments', desc: 'Coursework & submissions', color: '#db2777', bg: 'var(--danger-bg)' },
              { to: '/announcements', icon: Bell, title: 'Announcements', desc: 'Campus notices & circulars', color: '#0a1b44', bg: 'var(--bg-surface-alt)' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div className="kpi-icon" style={{ background: item.bg, color: item.color }}>
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.02rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Departments */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Academic Information</div>
              <h2>Engineering Departments</h2>
              <p className="section-desc">Seven specialized undergraduate departments equipped with modern laboratories and experienced faculty.</p>
            </div>
            <Link to="/about" className="btn btn-outline">
              About College <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid-auto">
            {DEPARTMENTS.map((dept) => (
              <div key={dept.code} className="card card-hover" style={{ borderTop: `4px solid ${dept.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span className="badge badge-purple">{dept.code}</span>
                  <Building2 size={18} color={dept.color} />
                </div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: 6 }}>{dept.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 12 }}>HOD: {dept.hod}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, borderTop: '1px solid var(--border)', paddingTop: 10 }}>
                  <span>Intake: {dept.intake}</span>
                  <span>{dept.labs} Labs</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements & Student Spotlight */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <div className="card-head">
              <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Bell size={19} color="var(--purple-600)" /> College Announcements
              </h3>
              <Link to="/announcements" className="btn btn-outline btn-sm">View All</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {announcements.slice(0, 4).map((ann) => (
                <div
                  key={ann.id}
                  style={{
                    padding: 14,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-surface-alt)',
                    borderLeft: `4px solid ${ann.priority === 'High' ? 'var(--danger)' : 'var(--purple-600)'}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '0.92rem' }}>{ann.title}</strong>
                    <span className={`badge ${ann.priority === 'High' ? 'badge-danger' : 'badge-purple'}`}>{ann.category}</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{ann.body}</p>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 6 }}>
                    {ann.date} • {ann.author}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card" style={{ background: 'var(--hero-gradient)', color: '#fff', border: 'none' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.08em', color: '#ddd6fe', textTransform: 'uppercase', marginBottom: 6 }}>
                Student Information Hub
              </div>
              <h3 style={{ color: '#fff', fontSize: '1.35rem', marginBottom: 10 }}>
                Everything Students Need in One Dashboard
              </h3>
              <p style={{ color: '#dce6ff', fontSize: '0.9rem', marginBottom: 18 }}>
                Track live attendance percentage, view semester exam results and SGPA, follow your weekly class timetable, submit assignments, and pay tuition fees with instant digital receipts.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/student" className="btn btn-light btn-sm">Open Student Portal</Link>
                <Link to="/results" className="btn btn-glass btn-sm">View Exam Results</Link>
              </div>
            </div>

            <div className="card">
              <div className="card-head">
                <h3>Contact Information</h3>
                <Link to="/contact" className="btn btn-outline btn-sm">Contact Page</Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <MapPin size={17} color="var(--purple-600)" /> Vishnu Campus Road, Engineering Enclave (Sample)
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Phone size={17} color="var(--purple-600)" /> +91 40 2345 6789 (Mon – Sat, 9:00 AM – 5:00 PM)
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Mail size={17} color="var(--purple-600)" /> info@vishnu-demo.edu
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
