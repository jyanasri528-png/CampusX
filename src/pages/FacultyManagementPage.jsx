import React, { useMemo, useState } from 'react';
import { Download, Edit3, Mail, Phone, Plus, Search, Trash2 } from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import Modal from '../components/Modal';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';
import { DEPARTMENTS } from '../data/seedData';
import { downloadCsv } from '../utils/csvExport';

const EMPTY = {
  name: '',
  dept: 'CSE',
  designation: 'Assistant Professor',
  qualification: 'M.Tech',
  experience: '5 Years',
  email: '',
  phone: '',
  subjects: '',
};

export default function FacultyManagementPage() {
  const { faculty, addFaculty, updateFaculty, deleteFaculty } = useCollege();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faculty.filter((f) => {
      const mQ = !q || f.name.toLowerCase().includes(q) || f.designation.toLowerCase().includes(q) || f.email.toLowerCase().includes(q);
      const mD = dept === 'All' || f.dept === dept;
      return mQ && mD;
    });
  }, [faculty, search, dept]);

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModalOpen(true); };
  const openEdit = (f) => {
    setEditing(f);
    setForm({ ...f, subjects: Array.isArray(f.subjects) ? f.subjects.join(', ') : f.subjects });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing) {
      updateFaculty(editing.id, form);
      showToast(`Updated ${form.name}.`, 'success');
    } else {
      addFaculty(form);
      showToast(`Added faculty member ${form.name}!`, 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (f) => {
    if (!window.confirm(`Remove ${f.name} from faculty directory?`)) return;
    deleteFaculty(f.id);
    showToast(`Removed ${f.name}.`, 'warning');
  };

  return (
    <PortalLayout title="Faculty Management" subtitle="Manage teaching staff, designations, and subject assignments">
      <div className="portal-page-head">
        <div>
          <h1>Faculty Directory ({faculty.length})</h1>
          <p>Department heads, professors, and assigned teaching workloads.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              downloadCsv('vishnu_faculty.csv', ['ID', 'Name', 'Dept', 'Designation', 'Qualification', 'Email', 'Subjects'],
                filtered.map((f) => [f.id, f.name, f.dept, f.designation, f.qualification, f.email, (f.subjects || []).join('; ')]));
              showToast('Exported faculty CSV.', 'success');
            }}
          >
            <Download size={15} /> Export CSV
          </button>
          <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus size={15} /> Add Faculty</button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <div className="search-input-wrap">
            <Search size={16} />
            <input placeholder="Search faculty by name, designation, or email..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="form-control" value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d.code} value={d.code}>{d.code}</option>)}
          </select>
        </div>
      </div>

      <div className="grid-3">
        {filtered.map((f) => (
          <div key={f.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div className="avatar">{f.name.replace(/^(Dr\.|Prof\.)\s*/i, '').split(' ').map((w) => w[0]).slice(0, 2).join('')}</div>
                <div>
                  <h3 style={{ fontSize: '1rem' }}>{f.name}</h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--purple-600)', fontWeight: 700 }}>{f.designation}</div>
                </div>
              </div>
              <span className="badge badge-navy">{f.dept}</span>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 5 }}>
              <span><strong>Qualification:</strong> {f.qualification} • {f.experience}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Mail size={13} color="var(--purple-500)" /> {f.email}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Phone size={13} color="var(--purple-500)" /> {f.phone}</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {(f.subjects || []).map((s) => (
                <span key={s} className="badge badge-purple">{s}</span>
              ))}
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
              <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => openEdit(f)}><Edit3 size={14} /> Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(f)}><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Faculty Member' : 'Add Faculty Member'} wide>
        <form onSubmit={handleSave} className="form-grid">
          <div className="form-group"><label className="form-label">Full Name</label><input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-control" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })}>
              {DEPARTMENTS.map((d) => <option key={d.code} value={d.code}>{d.code}</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label">Designation</label><input className="form-control" value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} required /></div>
          <div className="form-group"><label className="form-label">Qualification</label><input className="form-control" value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Experience</label><input className="form-control" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Phone</label><input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="form-group full"><label className="form-label">Email</label><input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
          <div className="form-group full"><label className="form-label">Assigned Subjects (comma-separated)</label><input className="form-control" placeholder="CS501 - DBMS, CS503 - Networks" value={form.subjects} onChange={(e) => setForm({ ...form, subjects: e.target.value })} /></div>
          <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editing ? 'Save Changes' : 'Add Faculty'}</button>
          </div>
        </form>
      </Modal>
    </PortalLayout>
  );
}
