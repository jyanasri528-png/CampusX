import React, { useState } from 'react';
import { Award, BookOpenCheck, CheckCircle2, Plus, Upload } from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import Modal from '../components/Modal';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';
import { DEPARTMENTS, SUBJECTS } from '../data/seedData';

export default function AssignmentsPage() {
  const { assignments, addAssignment, submitAssignment, gradeAssignment } = useCollege();
  const { showToast } = useToast();

  const [filter, setFilter] = useState('All');
  const [createOpen, setCreateOpen] = useState(false);
  const [gradeTarget, setGradeTarget] = useState(null);
  const [score, setScore] = useState(18);
  const [form, setForm] = useState({
    title: '',
    subject: SUBJECTS[0].name,
    dept: 'CSE',
    facultyName: 'Dr. Ramesh Kulkarni',
    dueDate: '2027-01-25',
    maxMarks: 20,
    description: '',
  });

  const visible = assignments.filter((a) => filter === 'All' || a.status === filter);

  const handleCreate = (e) => {
    e.preventDefault();
    addAssignment(form);
    showToast(`Assignment "${form.title}" published!`, 'success');
    setCreateOpen(false);
    setForm({ ...form, title: '', description: '' });
  };

  const handleSubmitWork = (a) => {
    submitAssignment(a.id);
    showToast(`Submitted "${a.title}" successfully!`, 'success');
  };

  const handleGrade = (e) => {
    e.preventDefault();
    gradeAssignment(gradeTarget.id, score);
    showToast(`Graded "${gradeTarget.title}" — ${score}/${gradeTarget.maxMarks}`, 'success');
    setGradeTarget(null);
  };

  return (
    <PortalLayout title="Assignments" subtitle="Create coursework, submit solutions, and grade student work">
      <div className="portal-page-head">
        <div>
          <h1>Assignments &amp; Coursework</h1>
          <p>Manage deadlines, submission progress, and faculty evaluations.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setCreateOpen(true)}>
          <Plus size={15} /> Create Assignment
        </button>
      </div>

      <div className="pills">
        {['All', 'Pending', 'Submitted', 'Graded'].map((st) => (
          <button key={st} className={`pill ${filter === st ? 'active' : ''}`} onClick={() => setFilter(st)}>
            {st}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {visible.map((a) => {
          const pct = Math.round((a.submittedCount / Math.max(1, a.totalCount)) * 100);
          return (
            <div key={a.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <span className="badge badge-purple" style={{ marginBottom: 6 }}>{a.dept} • {a.subject}</span>
                  <h3 style={{ fontSize: '1.08rem' }}>{a.title}</h3>
                </div>
                <span className={`badge ${a.status === 'Graded' ? 'badge-success' : a.status === 'Submitted' ? 'badge-info' : 'badge-warning'}`}>
                  {a.status}
                </span>
              </div>

              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{a.description}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span>Faculty: {a.facultyName}</span>
                <span>Due: <strong>{a.dueDate}</strong> • Max {a.maxMarks} marks</span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 600, marginBottom: 4 }}>
                  <span>Class Submissions</span>
                  <span>{a.submittedCount} / {a.totalCount} ({pct}%)</span>
                </div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                {a.studentScore !== null ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--success)', fontSize: '0.88rem' }}>
                    <Award size={16} /> Score: {a.studentScore} / {a.maxMarks}
                  </span>
                ) : (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {a.status === 'Submitted' ? 'Awaiting grading' : 'Not yet submitted'}
                  </span>
                )}
                <div style={{ display: 'flex', gap: 8 }}>
                  {a.status === 'Pending' && (
                    <button className="btn btn-primary btn-sm" onClick={() => handleSubmitWork(a)}>
                      <Upload size={14} /> Submit Work
                    </button>
                  )}
                  <button className="btn btn-outline btn-sm" onClick={() => { setGradeTarget(a); setScore(a.studentScore ?? Math.round(a.maxMarks * 0.85)); }}>
                    <CheckCircle2 size={14} /> Grade
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {visible.length === 0 && (
          <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
            <BookOpenCheck size={32} style={{ marginBottom: 8, opacity: 0.5 }} />
            <p>No assignments found under &quot;{filter}&quot;.</p>
          </div>
        )}
      </div>

      {/* Create Assignment Modal */}
      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Create New Assignment">
        <form onSubmit={handleCreate} className="form-grid">
          <div className="form-group full"><label className="form-label">Title</label><input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-control" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })}>
              {DEPARTMENTS.map((d) => <option key={d.code} value={d.code}>{d.code}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Subject</label>
            <select className="form-control" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
              {SUBJECTS.map((s) => <option key={s.code} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label">Due Date</label><input type="date" className="form-control" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required /></div>
          <div className="form-group"><label className="form-label">Max Marks</label><input type="number" min={5} max={100} className="form-control" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })} required /></div>
          <div className="form-group full"><label className="form-label">Instructions</label><textarea className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
          <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-outline" onClick={() => setCreateOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Publish</button>
          </div>
        </form>
      </Modal>

      {/* Grade Modal */}
      <Modal isOpen={Boolean(gradeTarget)} onClose={() => setGradeTarget(null)} title="Grade Assignment">
        {gradeTarget && (
          <form onSubmit={handleGrade} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p style={{ fontWeight: 700 }}>{gradeTarget.title}</p>
            <div className="form-group">
              <label className="form-label">Score (0 – {gradeTarget.maxMarks})</label>
              <input type="number" min={0} max={gradeTarget.maxMarks} className="form-control" value={score} onChange={(e) => setScore(e.target.value)} required />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-outline" onClick={() => setGradeTarget(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Grade</button>
            </div>
          </form>
        )}
      </Modal>
    </PortalLayout>
  );
}
