import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Bell,
  BookOpenCheck,
  CalendarClock,
  ClipboardCheck,
  Mail,
  Phone,
  Wallet,
} from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import KpiCard from '../components/KpiCard';
import { useCollege } from '../context/CollegeContext';
import { TIME_PERIODS } from '../data/seedData';

export default function StudentDashboard() {
  const { students, results, fees, assignments, announcements, timetable } = useCollege();
  const me = students[0]; // Primary demo student: Ananya Sharma
  const myResults = results.filter((r) => r.studentId === me?.id);
  const myFees = fees.filter((f) => f.studentId === me?.id);
  const myAssignments = assignments.filter((a) => a.dept === (me?.dept || 'CSE'));
  const pendingFees = myFees.reduce((s, f) => s + (f.amount - f.paidAmount), 0);
  const pendingAsg = myAssignments.filter((a) => a.status === 'Pending').length;
  const todayRow = timetable[me?.dept || 'CSE']?.[0];

  return (
    <PortalLayout
      title="Student Dashboard"
      subtitle={`Vishnu Engineering College • ${me?.name || 'Student'} (${me?.rollNo || ''})`}
    >
      {/* Profile Hero Strip */}
      <div className="card" style={{ background: 'var(--hero-gradient)', color: '#fff', border: 'none', marginBottom: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div className="avatar lg" style={{ background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.35)' }}>
            {(me?.name || 'AS').split(' ').map((w) => w[0]).slice(0, 2).join('')}
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ddd6fe', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              Student Profile • {me?.rollNo}
            </div>
            <h1 style={{ color: '#fff', fontSize: '1.7rem', margin: '2px 0 4px' }}>{me?.name}</h1>
            <div style={{ fontSize: '0.88rem', color: '#dce6ff', display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <span>{me?.dept} • {me?.year} ({me?.semester})</span>
              <span style={{ display: 'inline-flex', gap: 5, alignItems: 'center' }}><Mail size={14} /> {me?.email}</span>
              <span style={{ display: 'inline-flex', gap: 5, alignItems: 'center' }}><Phone size={14} /> {me?.phone}</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/results" className="btn btn-light btn-sm">View Grade Card</Link>
          <Link to="/fees" className="btn btn-glass btn-sm">Fee Receipts</Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-4" style={{ marginBottom: 22 }}>
        <KpiCard icon={<ClipboardCheck size={22} />} label="Attendance" value={`${me?.attendancePct || 0}%`} trend={me?.attendancePct >= 75 ? 'Eligible for Exams' : 'Low Attendance Alert'} bg="var(--success-bg)" color="var(--success)" />
        <KpiCard icon={<Award size={22} />} label="Current CGPA" value={me?.cgpa || '—'} trend={`${myResults.length} subjects graded`} bg="var(--purple-100)" color="var(--purple-600)" />
        <KpiCard icon={<BookOpenCheck size={22} />} label="Pending Assignments" value={pendingAsg} trend={`${myAssignments.length} total assigned`} bg="var(--warning-bg)" color="var(--warning)" />
        <KpiCard icon={<Wallet size={22} />} label="Fee Payment Status" value={pendingFees === 0 ? 'Paid' : `₹${pendingFees.toLocaleString('en-IN')}`} trend={pendingFees === 0 ? 'No dues remaining' : 'Balance pending'} bg={pendingFees === 0 ? 'var(--success-bg)' : 'var(--danger-bg)'} color={pendingFees === 0 ? 'var(--success)' : 'var(--danger)'} />
      </div>

      <div className="charts-row">
        {/* Examination Results Snapshot */}
        <div className="card">
          <div className="card-head">
            <h3>Examination Results ({me?.semester})</h3>
            <Link to="/results" className="btn btn-outline btn-sm">Full Transcript</Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Internal</th>
                  <th>External</th>
                  <th>Total</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {myResults.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600 }}>{r.subject}</td>
                    <td>{r.internal}</td>
                    <td>{r.external}</td>
                    <td><strong>{r.total}</strong></td>
                    <td><span className="badge badge-purple">{r.grade}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Today's Class Timetable */}
        <div className="card">
          <div className="card-head">
            <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <CalendarClock size={18} color="var(--purple-600)" /> Class Timetable (Monday)
            </h3>
            <Link to="/timetable" className="btn btn-outline btn-sm">Weekly View</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {(todayRow?.slots || []).map((slot, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 13px',
                  borderRadius: 'var(--radius-sm)',
                  background: slot === 'Break' ? 'var(--warning-bg)' : 'var(--bg-surface-alt)',
                  borderLeft: `3.5px solid ${slot === 'Break' ? 'var(--warning)' : 'var(--purple-600)'}`,
                  fontSize: '0.85rem',
                }}
              >
                <span style={{ fontWeight: 700 }}>{slot}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.77rem' }}>{TIME_PERIODS[idx]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assignments & Notifications */}
      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>My Assignments</h3>
            <Link to="/assignments" className="btn btn-outline btn-sm">Manage All</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {myAssignments.slice(0, 4).map((a) => (
              <div key={a.id} style={{ padding: 13, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{a.title}</div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>{a.subject} • Due {a.dueDate}</div>
                </div>
                <span className={`badge ${a.status === 'Graded' ? 'badge-success' : a.status === 'Submitted' ? 'badge-info' : 'badge-warning'}`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Bell size={18} color="var(--purple-600)" /> Notifications &amp; Notices
            </h3>
            <Link to="/announcements" className="btn btn-outline btn-sm">All Notices</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {announcements.slice(0, 4).map((n) => (
              <div key={n.id} style={{ padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-alt)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{n.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{n.date} • {n.category}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
