import React, { useMemo, useState } from 'react';
import { Download, Edit3, Plus, Printer, Search, Trash2 } from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import Modal from '../components/Modal';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';
import { DEPARTMENTS, SUBJECTS } from '../data/seedData';
import { downloadCsv } from '../utils/csvExport';

export default function ResultsPage() {
  const { results, students, addOrUpdateResult, deleteResult } = useCollege();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    id: null,
    studentId: students[0]?.id || '',
    subject: SUBJECTS[0].name,
    semester: 'Sem 5',
    internal: 25,
    external: 58,
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return results.filter((r) => {
      const mQ = !q || r.studentName.toLowerCase().includes(q) || r.rollNo.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q);
      const mD = dept === 'All' || r.dept === dept;
      return mQ && mD;
    });
  }, [results, search, dept]);

  const openAdd = () => {
    setForm({ id: null, studentId: students[0]?.id || '', subject: SUBJECTS[0].name, semester: 'Sem 5', internal: 25, external: 55 });
    setModalOpen(true);
  };
  const openEdit = (r) => {
    setForm({ id: r.id, studentId: r.studentId, subject: r.subject, semester: r.semester, internal: r.internal, external: r.external });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const stu = students.find((s) => s.id === form.studentId) || students[0];
    addOrUpdateResult({
      ...form,
      studentName: stu.name,
      rollNo: stu.rollNo,
      dept: stu.dept,
    });
    showToast(form.id ? 'Updated marks successfully.' : 'Uploaded new exam marks!', 'success');
    setModalOpen(false);
  };

  return (
    <PortalLayout title="Examination Results" subtitle="View transcripts, calculate grades, and upload student marks">
      <div className="portal-page-head">
        <div>
          <h1>Examination Results &amp; Gradebook</h1>
          <p>Automatic total, letter grade, and Pass/Fail evaluation on every upload.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }} className="no-print">
          <button className="btn btn-outline btn-sm" onClick={() => window.print()}><Printer size={15} /> Print Sheet</button>
          <button className="btn btn-outline btn-sm" onClick={() => {
            downloadCsv('vishnu_exam_results.csv', ['Roll No', 'Student', 'Dept', 'Semester', 'Subject', 'Internal', 'External', 'Total', 'Grade', 'Status'],
              filtered.map((r) => [r.rollNo, r.studentName, r.dept, r.semester, r.subject, r.internal, r.external, r.total, r.grade, r.status]));
            showToast('Exported results CSV.', 'success');
          }}><Download size={15} /> Export CSV</button>
          <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus size={15} /> Upload Marks</button>
        </div>
      </div>

      <div className="card">
        <div className="toolbar no-print">
          <div className="search-input-wrap">
            <Search size={16} />
            <input placeholder="Search by student, roll number, or subject..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="form-control" value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d.code} value={d.code}>{d.code}</option>)}
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student</th>
                <th>Subject</th>
                <th>Internal (30)</th>
                <th>External (70)</th>
                <th>Total (100)</th>
                <th>Grade</th>
                <th>Result</th>
                <th className="no-print">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.rollNo}</strong></td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{r.studentName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.dept} • {r.semester}</div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{r.subject}</td>
                  <td>{r.internal}</td>
                  <td>{r.external}</td>
                  <td><strong>{r.total}</strong></td>
                  <td><span className="badge badge-purple">{r.grade}</span></td>
                  <td><span className={`badge ${r.status === 'Pass' ? 'badge-success' : 'badge-danger'}`}>{r.status}</span></td>
                  <td className="no-print">
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn-icon" onClick={() => openEdit(r)} title="Edit marks"><Edit3 size={14} /></button>
                      <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => { deleteResult(r.id); showToast('Removed record.', 'warning'); }} title="Delete"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={form.id ? 'Edit Exam Marks' : 'Upload Student Marks'}>
        <form onSubmit={handleSave} className="form-grid">
          <div className="form-group full">
            <label className="form-label">Student</label>
            <select className="form-control" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required>
              {students.map((s) => <option key={s.id} value={s.id}>{s.rollNo} — {s.name} ({s.dept})</option>)}
            </select>
          </div>
          <div className="form-group full">
            <label className="form-label">Subject</label>
            <select className="form-control" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
              {SUBJECTS.map((s) => <option key={s.code} value={s.name}>{s.code} — {s.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Internal Marks (0–30)</label>
            <input type="number" min={0} max={30} className="form-control" value={form.internal} onChange={(e) => setForm({ ...form, internal: e.target.value })} required />
          </div>
          <div className="form-group">
            <label className="form-label">External Marks (0–70)</label>
            <input type="number" min={0} max={70} className="form-control" value={form.external} onChange={(e) => setForm({ ...form, external: e.target.value })} required />
          </div>
          <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Marks</button>
          </div>
        </form>
      </Modal>
    </PortalLayout>
  );
}
