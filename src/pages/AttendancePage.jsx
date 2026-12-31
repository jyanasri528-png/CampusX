import React, { useEffect, useMemo, useState } from 'react';
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CheckCircle2, ClipboardCheck, Save } from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import KpiCard from '../components/KpiCard';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';
import { ATTENDANCE_TREND, SUBJECTS } from '../data/seedData';

export default function AttendancePage() {
  const { students, attendanceLog, saveAttendance } = useCollege();
  const { showToast } = useToast();

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [subjectCode, setSubjectCode] = useState(SUBJECTS[0].code);
  const key = `${selectedDate}|${subjectCode}`;

  const [marks, setMarks] = useState({});

  useEffect(() => {
    const existing = attendanceLog[key] || {};
    const init = {};
    students.forEach((s) => { init[s.id] = existing[s.id] || 'Present'; });
    setMarks(init);
  }, [key, attendanceLog, students]);

  const handleSet = (stuId, status) => setMarks((prev) => ({ ...prev, [stuId]: status }));
  const markAll = (status) => {
    const all = {};
    students.forEach((s) => { all[s.id] = status; });
    setMarks(all);
  };

  const handleSave = () => {
    saveAttendance(key, marks);
    showToast(`Saved attendance for ${subjectCode} on ${selectedDate}!`, 'success');
  };

  const counts = useMemo(() => {
    let present = 0; let absent = 0; let late = 0;
    students.forEach((s) => {
      const m = marks[s.id] || 'Present';
      if (m === 'Present') present += 1;
      else if (m === 'Absent') absent += 1;
      else late += 1;
    });
    return { present, absent, late };
  }, [marks, students]);

  return (
    <PortalLayout title="Attendance Management" subtitle="Mark daily student attendance and track department trends">
      <div className="portal-page-head">
        <div>
          <h1>Daily Attendance Register</h1>
          <p>Select date and subject, mark each student Present, Absent, or Late, and save live.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={handleSave}>
          <Save size={15} /> Save Attendance
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <KpiCard icon={<CheckCircle2 size={22} />} label="Marked Present" value={counts.present} bg="var(--success-bg)" color="var(--success)" />
        <KpiCard icon={<ClipboardCheck size={22} />} label="Marked Absent" value={counts.absent} bg="var(--danger-bg)" color="var(--danger)" />
        <KpiCard icon={<ClipboardCheck size={22} />} label="Marked Late" value={counts.late} bg="var(--warning-bg)" color="var(--warning)" />
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="toolbar">
            <input type="date" className="form-control" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
            <select className="form-control" value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)}>
              {SUBJECTS.map((s) => <option key={s.code} value={s.code}>{s.code} — {s.name}</option>)}
            </select>
            <button className="btn btn-outline btn-sm" onClick={() => markAll('Present')}>All Present</button>
            <button className="btn btn-outline btn-sm" onClick={() => markAll('Absent')}>All Absent</button>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Student</th>
                  <th>Overall %</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const cur = marks[s.id] || 'Present';
                  return (
                    <tr key={s.id}>
                      <td><strong>{s.rollNo}</strong></td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{s.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.dept} • {s.year}</div>
                      </td>
                      <td>
                        <span className={`badge ${s.attendancePct < 75 ? 'badge-danger' : 'badge-success'}`}>{s.attendancePct}%</span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {['Present', 'Absent', 'Late'].map((st) => (
                            <button
                              key={st}
                              type="button"
                              className={`pill ${cur === st ? 'active' : ''}`}
                              style={cur === st ? { background: st === 'Present' ? 'var(--success)' : st === 'Absent' ? 'var(--danger)' : 'var(--warning)', borderColor: 'transparent', padding: '5px 11px' } : { padding: '5px 11px' }}
                              onClick={() => handleSet(s.id, st)}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Campus Monthly Trend</h3>
          </div>
          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ATTENDANCE_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="attendance" name="Avg Attendance %" fill="#6d28d9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 12 }}>
            Students below 75% attendance are highlighted in red automatically across dashboards.
          </p>
        </div>
      </div>
    </PortalLayout>
  );
}
