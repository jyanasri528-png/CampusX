import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Award,
  Bell,
  BookOpenCheck,
  Building2,
  CalendarClock,
  ClipboardCheck,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  UserCog,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import CollegeBrand from './CollegeBrand';
import { useCollege } from '../context/CollegeContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';

const NAV_GROUPS = [
  {
    label: 'Dashboards',
    items: [
      { to: '/admin', icon: ShieldCheck, label: 'Admin Dashboard' },
      { to: '/student', icon: GraduationCap, label: 'Student Dashboard' },
      { to: '/faculty', icon: UserCog, label: 'Faculty Dashboard' },
    ],
  },
  {
    label: 'Management',
    items: [
      { to: '/students', icon: Users, label: 'Student Management' },
      { to: '/faculty-management', icon: LayoutDashboard, label: 'Faculty Management' },
      { to: '/attendance', icon: ClipboardCheck, label: 'Attendance' },
      { to: '/results', icon: Award, label: 'Examination Results' },
      { to: '/timetable', icon: CalendarClock, label: 'Timetable' },
      { to: '/fees', icon: Wallet, label: 'Fee Management' },
      { to: '/assignments', icon: BookOpenCheck, label: 'Assignments' },
    ],
  },
  {
    label: 'College Website',
    items: [
      { to: '/announcements', icon: Bell, label: 'Announcements' },
      { to: '/about', icon: Building2, label: 'About College' },
      { to: '/', icon: Home, label: 'Public Home Page' },
    ],
  },
];

export default function PortalLayout({ title, subtitle, children }) {
  const { currentUser, setRole, logout, resetDemoData, announcements } = useCollege();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeRole = currentUser?.role || 'admin';
  const initials = (currentUser?.name || 'VE')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleRoleSwitch = (role) => {
    setRole(role);
    showToast(`Switched preview role to ${role.toUpperCase()}`, 'info');
    navigate(role === 'student' ? '/student' : role === 'faculty' ? '/faculty' : '/admin');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleReset = () => {
    if (!window.confirm('Reset all demo students, fees, marks, and announcements back to defaults?')) return;
    resetDemoData();
    showToast('Demo data restored to defaults.', 'info');
  };

  return (
    <div className="portal-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <CollegeBrand inverse subtitle="Campus ERP Portal" />
          </Link>
          <button
            className="btn-icon portal-menu-toggle"
            style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'transparent', color: '#fff' }}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-scroll" aria-label="Portal Navigation">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="sidebar-group-label">{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            className="btn btn-glass btn-sm"
            style={{ width: '100%', justifyContent: 'flex-start' }}
            onClick={handleReset}
          >
            <RotateCcw size={14} /> Reset Demo Data
          </button>
          <button
            className="btn btn-sm"
            style={{
              width: '100%',
              justifyContent: 'flex-start',
              background: 'rgba(225, 29, 72, 0.16)',
              color: '#fda4af',
              borderColor: 'rgba(244, 63, 94, 0.25)',
            }}
            onClick={handleLogout}
          >
            <LogOut size={14} /> Switch / Sign Out
          </button>
        </div>
      </aside>

      <div className="portal-main">
        <header className="portal-topbar no-print">
          <div className="portal-topbar-left">
            <button
              className="btn-icon portal-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={19} />
            </button>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.02rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {title || 'Vishnu Engineering College'}
              </div>
              {subtitle && (
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {subtitle}
                </div>
              )}
            </div>
          </div>

          <div className="portal-topbar-right">
            <div className="role-switch-bar" title="Quickly preview each portal role">
              {['admin', 'faculty', 'student'].map((r) => (
                <button
                  key={r}
                  className={`role-switch-btn ${activeRole === r ? 'active' : ''}`}
                  onClick={() => handleRoleSwitch(r)}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>

            <Link to="/announcements" className="btn-icon" title="Announcements">
              <Bell size={18} />
              <span
                style={{
                  position: 'absolute',
                  top: 5,
                  right: 5,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#e11d48',
                  display: announcements.length > 0 ? 'block' : 'none',
                }}
              />
            </Link>

            <button className="btn-icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div className="avatar">{initials}</div>
              <div style={{ lineHeight: 1.2 }} className="no-print">
                <div style={{ fontSize: '0.82rem', fontWeight: 700, maxWidth: 140, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {currentUser?.name || 'Demo Admin'}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--purple-600)', fontWeight: 700, textTransform: 'uppercase' }}>
                  {activeRole}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="portal-content anim-up">{children}</div>
      </div>
    </div>
  );
}
