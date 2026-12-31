import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  BookOpenCheck,
  CalendarClock,
  ClipboardCheck,
  Users,
} from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import KpiCard from '../components/KpiCard';
import { useCollege } from '../context/CollegeContext';
import { SUBJECTS, TIME_PERIODS } from '../data/seedData';

export default function FacultyDashboard() {
  const { faculty, students, assignments, timetable } = useCollege();
  const me = faculty[0]; // Demo faculty: Dr. Ramesh Kulkarni
  const mySubjects = SUBJECTS.filter((s) => s.facultyId === me?.id || s.dept === me?.dept).slice(0, 4);
  const myStudents = students.filter((s) => s.dept === (me?.dept || 'CSE'));
  const todayRow = timetable[me?.dept || 'CSE']?.[0];

  return (
    <PortalLayout
      title="Faculty Dashboard"
      subtitle={`Vishnu Engineering College • ${me?.name || 'Faculty'} (${me?.dept || 'CSE'})`}
    >
      {/* Profile Hero */}
      <div className="card" style={{ background: 'var(--hero-gradient)', color: '#fff', border: 'none', marginBottom: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div className="avatar lg" style={{ background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.35)' }}>
            RK
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ddd6fe', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              Faculty Profile • {me?.id}
            </div>
            <h1 style={{ color: '#fff', fontSize: '1.65rem', margin: '2px 0 4px' }}>{me?.name}</h1>
            <p style={{ color: '#dce6ff', fontSize: '0.88rem' }}>
              {me?.designation} • {me?.dept} • {me?.qualification} ({me?.experience})
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/attendance" className="btn btn-light btn-sm"><ClipboardCheck size={15} /> Mark Attendance</Link>
          <Link to="/results" className="btn btn-glass btn-sm"><Award size={15} /> Upload Marks</Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid-4" style={{ marginBottom: 22 }}>
        <KpiCard icon={<BookOpen size={22} />} label="Assigned Subjects" value={mySubjects.length} trend="Current Semester" bg="var(--purple-100)" color="var(--purple-600)" />
        <KpiCard icon={<Users size={22} />} label="Students in Dept." value={myStudents.length} trend={me?.dept} bg="var(--info-bg)" color="var(--info)" />
        <KpiCard icon={<BookOpenCheck size={22} />} label="Active Assignments" value={assignments.length} trend="Track submissions" bg="var(--warning-bg)" color="var(--warning)" />
        <KpiCard icon={<CalendarClock size={22} />} label="Classes Today" value="4" trend="Lectures & Lab" bg="var(--success-bg)" color="var(--success)" />
      </div>

      <div className="charts-row">
        {/* Assigned Subjects */}
        <div className="card">
          <div className="card-head">
            <h3>Assigned Subjects</h3>
            <Link to="/assignments" className="btn btn-outline btn-sm">Manage Assignments</Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Subject Name</th>
                  <th>Semester</th>
                  <th>Credits</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {mySubjects.map((sub) => (
                  <tr key={sub.code}>
                    <td><span className="badge badge-purple">{sub.code}</span></td>
                    <td style={{ fontWeight: 600 }}>{sub.name}</td>
                    <td>{sub.sem}</td>
                    <td>{sub.credits}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <Link to="/attendance" className="btn btn-outline btn-sm">Attendance</Link>
                        <Link to="/results" className="btn btn-navy btn-sm">Marks</Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Teaching Schedule */}
        <div className="card">
          <div className="card-head">
            <h3>Today&apos;s Teaching Timetable</h3>
            <Link to="/timetable" className="btn btn-outline btn-sm">Full Grid</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {(todayRow?.slots || []).map((slot, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px 13px',
                  borderRadius: 'var(--radius-sm)',
                  background: slot === 'Break' ? 'var(--warning-bg)' : 'var(--bg-surface-alt)',
                  borderLeft: `3.5px solid ${slot === 'Break' ? 'var(--warning)' : 'var(--navy-700)'}`,
                  fontSize: '0.85rem',
                }}
              >
                <strong>{slot}</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.77rem' }}>{TIME_PERIODS[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid-3">
        <Link to="/attendance" className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="kpi-icon" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}><ClipboardCheck size={22} /></div>
          <div>
            <h4>Student Attendance</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Mark daily Present / Absent / Late</p>
          </div>
        </Link>
        <Link to="/results" className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="kpi-icon" style={{ background: 'var(--purple-100)', color: 'var(--purple-600)' }}><Award size={22} /></div>
          <div>
            <h4>Upload Marks</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Update internal &amp; external scores</p>
          </div>
        </Link>
        <Link to="/assignments" className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="kpi-icon" style={{ background: 'var(--info-bg)', color: 'var(--info)' }}><BookOpenCheck size={22} /></div>
          <div>
            <h4>Manage Assignments</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Create &amp; grade student tasks</p>
          </div>
        </Link>
      </div>
    </PortalLayout>
  );
}
