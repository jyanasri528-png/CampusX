import React, { useMemo, useState } from 'react';
import { Bell, Plus, Search, Trash2 } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import Modal from '../components/Modal';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';

const CATEGORIES = ['All', 'Academic', 'Exam', 'Event', 'Placement', 'General'];

export default function AnnouncementsPage() {
  const { announcements, addAnnouncement, deleteAnnouncement } = useCollege();
  const { showToast } = useToast();

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'Academic', priority: 'Normal', author: 'Principal Office', body: '' });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return announcements.filter((a) => {
      const mC = category === 'All' || a.category === category;
      const mQ = !q || a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q);
      return mC && mQ;
    });
  }, [announcements, category, search]);

  const handlePost = (e) => {
    e.preventDefault();
    addAnnouncement(form);
    showToast('Announcement published to college notice board!', 'success');
    setOpen(false);
    setForm({ title: '', category: 'Academic', priority: 'Normal', author: 'Principal Office', body: '' });
  };

  return (
    <PublicLayout>
      <section className="page-banner">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ddd6fe', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
              Campus Notice Board
            </div>
            <h1>College Announcements</h1>
            <p>Circulars, examination notifications, placement updates, and campus notices for Vishnu Engineering College.</p>
          </div>
          <button className="btn btn-light" onClick={() => setOpen(true)}>
            <Plus size={17} /> Post Announcement
          </button>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="search-input-wrap">
              <Search size={16} />
              <input placeholder="Search announcements..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          <div className="pills">
            {CATEGORIES.map((c) => (
              <button key={c} className={`pill ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {filtered.map((a) => (
              <article
                key={a.id}
                className="card"
                style={{ borderLeft: `5px solid ${a.priority === 'High' ? 'var(--danger)' : 'var(--purple-600)'}` }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, flexWrap: 'wrap' }}>
                      <span className="badge badge-purple">{a.category}</span>
                      {a.priority === 'High' && <span className="badge badge-danger">High Priority</span>}
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{a.date}</span>
                    </div>
                    <h3 style={{ fontSize: '1.14rem' }}>{a.title}</h3>
                  </div>
                  <button
                    className="btn-icon"
                    title="Delete announcement"
                    style={{ color: 'var(--danger)' }}
                    onClick={() => { deleteAnnouncement(a.id); showToast('Deleted announcement.', 'warning'); }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{a.body}</p>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 10, fontWeight: 600 }}>
                  Issued by: {a.author}
                </div>
              </article>
            ))}
            {filtered.length === 0 && (
              <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                <Bell size={30} style={{ marginBottom: 8, opacity: 0.5 }} />
                <p>No announcements match your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Post College Announcement">
        <form onSubmit={handlePost} className="form-grid">
          <div className="form-group full"><label className="form-label">Title</label><input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select className="form-control" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              <option>Normal</option><option>High</option>
            </select>
          </div>
          <div className="form-group full"><label className="form-label">Issued By</label><input className="form-control" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} required /></div>
          <div className="form-group full"><label className="form-label">Notice Content</label><textarea className="form-control" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} required /></div>
          <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Publish Notice</button>
          </div>
        </form>
      </Modal>
    </PublicLayout>
  );
}
