import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, LogIn, Mail, MapPin, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import CollegeBrand from './CollegeBrand';
import { useTheme } from '../context/ThemeContext';
import { useCollege } from '../context/CollegeContext';

export default function PublicLayout({ children }) {
  const { theme, toggleTheme } = useTheme();
  const { currentUser } = useCollege();
  const [open, setOpen] = useState(false);

  const portalLink =
    currentUser?.role === 'student' ? '/student' : currentUser?.role === 'faculty' ? '/faculty' : '/admin';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="sample-strip">
        Vishnu Engineering College — Interactive Demo Portal using sample data for presentation &amp; workshop showcase.
      </div>
      <header className="pub-nav">
        <div className="container pub-nav-inner">
          <Link to="/" onClick={() => setOpen(false)}>
            <CollegeBrand />
          </Link>

          <nav className="pub-links" aria-label="Main Navigation">
            <NavLink to="/" end className={({ isActive }) => `pub-link ${isActive ? 'active' : ''}`}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `pub-link ${isActive ? 'active' : ''}`}>About College</NavLink>
            <NavLink to="/announcements" className={({ isActive }) => `pub-link ${isActive ? 'active' : ''}`}>Announcements</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `pub-link ${isActive ? 'active' : ''}`}>Contact Us</NavLink>
            <NavLink to="/admin" className={({ isActive }) => `pub-link ${isActive ? 'active' : ''}`}>Admin</NavLink>
            <NavLink to="/student" className={({ isActive }) => `pub-link ${isActive ? 'active' : ''}`}>Student</NavLink>
            <NavLink to="/faculty" className={({ isActive }) => `pub-link ${isActive ? 'active' : ''}`}>Faculty</NavLink>
          </nav>

          <div className="pub-actions">
            <button className="btn-icon" onClick={toggleTheme} aria-label="Toggle color theme" title="Toggle theme">
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <div className="pub-actions-desktop">
              <Link to={portalLink} className="btn btn-outline btn-sm">
                <LayoutDashboard size={15} /> Portal
              </Link>
              <Link to="/login" className="btn btn-primary btn-sm">
                <LogIn size={15} /> Login
              </Link>
            </div>
            <button className="btn-icon pub-mobile-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <div className={`pub-drawer ${open ? 'open' : ''}`}>
          <NavLink to="/" end className="pub-link" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/about" className="pub-link" onClick={() => setOpen(false)}>About College</NavLink>
          <NavLink to="/announcements" className="pub-link" onClick={() => setOpen(false)}>Announcements</NavLink>
          <NavLink to="/contact" className="pub-link" onClick={() => setOpen(false)}>Contact Us</NavLink>
          <NavLink to="/admin" className="pub-link" onClick={() => setOpen(false)}>Admin Dashboard</NavLink>
          <NavLink to="/student" className="pub-link" onClick={() => setOpen(false)}>Student Dashboard</NavLink>
          <NavLink to="/faculty" className="pub-link" onClick={() => setOpen(false)}>Faculty Dashboard</NavLink>
          <Link to="/login" className="btn btn-primary btn-sm" style={{ marginTop: 8 }} onClick={() => setOpen(false)}>
            <LogIn size={15} /> Portal Login
          </Link>
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <CollegeBrand inverse />
              <p style={{ marginTop: 14, color: '#9fb2de', fontSize: '0.86rem', maxWidth: 320 }}>
                Empowering engineering excellence through innovation, research, and a unified digital campus management platform.
              </p>
            </div>
            <div>
              <h4>Institution</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About College</Link></li>
                <li><Link to="/announcements">Announcements</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4>Portals &amp; Modules</h4>
              <ul>
                <li><Link to="/admin">Admin Dashboard</Link></li>
                <li><Link to="/student">Student Dashboard</Link></li>
                <li><Link to="/faculty">Faculty Dashboard</Link></li>
                <li><Link to="/students">Student Management</Link></li>
                <li><Link to="/faculty-management">Faculty Management</Link></li>
                <li><Link to="/results">Examination Results</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact Campus</h4>
              <ul>
                <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <MapPin size={15} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>Vishnu Campus Road, Engineering Enclave (Sample Address)</span>
                </li>
                <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Phone size={15} /> <span>+91 40 2345 6789 (Demo)</span>
                </li>
                <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Mail size={15} /> <span>info@vishnu-demo.edu</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Vishnu Engineering College. All rights reserved.</span>
            <span>College Management System — Sample Demo Website</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
