import React, { useMemo, useState } from 'react';
import { Download, Edit3, Eye, Plus, Search, Trash2 } from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import Modal from '../components/Modal';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';
import { DEPARTMENTS } from '../data/seedData';
import { downloadCsv } from '../utils/csvExport';

const EMPTY_FORM = {
  rollNo: '',
  name: '',
  dept: 'CSE',
  year: '1st Year',
  semester: 'Sem 1',
  email: '',
  phone: '',
  attendancePct: 90,
  cgpa: 8.2,
  feeStatus: 'Pending',
};

export default function StudentManagementPage() {
  const { students, addStudent, updateStudent, deleteStudent } = useCollege();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((s) => {
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
      const matchDept = deptFilter === 'All' || s.dept === deptFilter;
      const matchYear = yearFilter === 'All' || s.year === yearFilter;
      return matchSearch && matchDept && matchYear;
    });
  }, [students, search, deptFilter, yearFilter]);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };
  const openEdit = (s) => {
    setEditing(s);
    setForm({ ...s });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing) {
      updateStudent(editing.id, form);
      showToast(`Updated record for ${form.name}.`, 'success');
    } else {
      addStudent(form);
      showToast(`Added student ${form.name}!`, 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (s) => {
    if (!window.confirm(`Remove student ${s.name} (${s.rollNo})?`)) return;
    deleteStudent(s.id);
    showToast(`Removed ${s.name}.`, 'warning');
  };

  const handleExport = () => {
    downloadCsv(
      'vishnu_students.csv',
      ['Roll No', 'Name', 'Department', 'Year', 'Semester', 'Email', 'Phone', 'Attendance %', 'CGPA', 'Fee Status'],
      filtered.map((s) => [s.rollNo, s.name, s.dept, s.year, s.semester, s.email, s.phone, s.attendancePct, s.cgpa, s.feeStatus])
    );
    showToast('Exported student list CSV.', 'success');
  };

  return (
    <PortalLayout title="Student Management" subtitle="Add, edit, search, filter, and export student records">
      <div className="portal-page-head">
        <div>
          <h1>Student Directory ({students.length})</h1>
          <p>Centralized registry across all Vishnu Engineering College departments.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn btn-outline btn-sm" onClick={handleExport}><Download size={15} /> Export CSV</button>
          <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus size={15} /> Add Student</button>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="search-input-wrap">
            <Search size={16} />
            <input placeholder="Search by name, roll number, or email..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="form-control" value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d.code} value={d.code}>{d.code}</option>)}
          </select>
          <select className="form-control" value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
            <option value="All">All Years</option>
            {['1st Year', '2nd Year', '3rd Year', '4th Year'].map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student</th>
                <th>Dept / Year</th>
                <th>Attendance</th>
                <th>CGPA</th>
                <th>Fee Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.rollNo}</strong></td>
                  <td>
                    <div style={{ fontWeight: 700 }}>{s.name}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{s.email}</div>
                  </td>
                  <td>{s.dept} • {s.year}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 110 }}>
                      <div className="progress-track" style={{ flex: 1 }}>
                        <div className="progress-fill" style={{ width: `${s.attendancePct}%`, background: s.attendancePct < 75 ? 'var(--danger)' : undefined }} />
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>{s.attendancePct}%</span>
                    </div>
                  </td>
                  <td><span className="badge badge-purple">{s.cgpa}</span></td>
                  <td>
                    <span className={`badge ${s.feeStatus === 'Paid' ? 'badge-success' : s.feeStatus === 'Overdue' ? 'badge-danger' : 'badge-warning'}`}>
                      {s.feeStatus}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn-icon" title="View Profile" onClick={() => setViewing(s)}><Eye size={15} /></button>
                      <button className="btn-icon" title="Edit" onClick={() => openEdit(s)}><Edit3 size={15} /></button>
                      <button className="btn-icon" title="Delete" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(s)}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>No students match your search criteria.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Student Record' : 'Add New Student'} wide>
        <form onSubmit={handleSave} className="form-grid">
          <div className="form-group">
            <label className="form-label">Roll Number</label>
            <input className="form-control" value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} placeholder="VEC25CSE001" required />
          </div>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Student full name" required />
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-control" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })}>
              {DEPARTMENTS.map((d) => <option key={d.code} value={d.code}>{d.code} — {d.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Year of Study</label>
            <select className="form-control" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}>
              {['1st Year', '2nd Year', '3rd Year', '4th Year'].map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Attendance %</label>
            <input type="number" min={0} max={100} className="form-control" value={form.attendancePct} onChange={(e) => setForm({ ...form, attendancePct: Number(e.target.value) })} />
          </div>
          <div className="form-group">
            <label className="form-label">Fee Status</label>
            <select className="form-control" value={form.feeStatus} onChange={(e) => setForm({ ...form, feeStatus: e.target.value })}>
              <option>Paid</option><option>Pending</option><option>Partial</option><option>Overdue</option>
            </select>
          </div>
          <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editing ? 'Save Changes' : 'Add Student'}</button>
          </div>
        </form>
      </Modal>

      {/* Profile Modal */}
      <Modal isOpen={Boolean(viewing)} onClose={() => setViewing(null)} title="Student Profile">
        {viewing && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
              <div className="avatar lg">{viewing.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</div>
              <div>
                <h3>{viewing.name}</h3>
                <p style={{ color: 'var(--purple-600)', fontWeight: 700, fontSize: '0.86rem' }}>{viewing.rollNo} • {viewing.dept}</p>
              </div>
            </div>
            <div className="grid-2" style={{ gap: 12, fontSize: '0.88rem' }}>
              <div className="card" style={{ padding: 12 }}><strong>Year / Sem:</strong> {viewing.year} ({viewing.semester})</div>
              <div className="card" style={{ padding: 12 }}><strong>CGPA:</strong> {viewing.cgpa}</div>
              <div className="card" style={{ padding: 12 }}><strong>Attendance:</strong> {viewing.attendancePct}%</div>
              <div className="card" style={{ padding: 12 }}><strong>Fees:</strong> {viewing.feeStatus}</div>
              <div className="card" style={{ padding: 12, gridColumn: '1 / -1' }}><strong>Email:</strong> {viewing.email} | <strong>Phone:</strong> {viewing.phone}</div>
            </div>
          </div>
        )}
      </Modal>
    </PortalLayout>
  );
}
