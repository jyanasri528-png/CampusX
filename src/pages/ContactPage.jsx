import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';

export default function ContactPage() {
  const { addInquiry } = useCollege();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: 'Admissions', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addInquiry(form);
    showToast('Your message has been submitted to Vishnu Engineering College!', 'success');
    setSent(true);
    setForm({ name: '', email: '', subject: 'Admissions', message: '' });
  };

  return (
    <PublicLayout>
      <section className="page-banner">
        <div className="container">
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ddd6fe', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
            Get In Touch
          </div>
          <h1>Contact Vishnu Engineering College</h1>
          <p>Reach out to our admissions desk, examination branch, accounts office, or department coordinators. (Sample contact directory.)</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-4" style={{ marginBottom: 32 }}>
            {[
              { icon: MapPin, title: 'Campus Address', line: 'Vishnu Campus Road, Engineering Enclave (Sample)' },
              { icon: Phone, title: 'Phone Desk', line: '+91 40 2345 6789 / 6790' },
              { icon: Mail, title: 'Email Support', line: 'info@vishnu-demo.edu' },
              { icon: Clock, title: 'Office Hours', line: 'Mon – Sat: 9:00 AM – 5:00 PM' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="card">
                  <div className="kpi-icon" style={{ background: 'var(--purple-100)', color: 'var(--purple-600)', marginBottom: 12 }}>
                    <Icon size={21} />
                  </div>
                  <h3 style={{ fontSize: '0.98rem', marginBottom: 4 }}>{item.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{item.line}</p>
                </div>
              );
            })}
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Send an Inquiry</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 18 }}>
                Questions about admissions, fee payments, exams, or campus visits? Write to us below.
              </p>

              {sent && (
                <div style={{ background: 'var(--success-bg)', color: 'var(--success)', padding: 12, borderRadius: 'var(--radius-md)', marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600, fontSize: '0.88rem' }}>
                  <CheckCircle2 size={18} /> Inquiry received! Our office will reply shortly. (Demo mode)
                </div>
              )}

              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="c-name">Full Name</label>
                  <input id="c-name" className="form-control" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="c-email">Email Address</label>
                  <input id="c-email" type="email" className="form-control" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="c-subj">Inquiry Topic</label>
                  <select id="c-subj" className="form-control" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                    <option>Admissions</option>
                    <option>Academic / Departments</option>
                    <option>Examinations &amp; Results</option>
                    <option>Fee Payments &amp; Receipts</option>
                    <option>Placements &amp; Internships</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="c-msg">Message</label>
                  <textarea id="c-msg" className="form-control" placeholder="How can we help you?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
                </div>
                <div className="form-group full">
                  <button type="submit" className="btn btn-primary btn-lg">
                    <Send size={17} /> Send Message
                  </button>
                </div>
              </form>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Department Directory (Demo)</h2>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Office / Desk</th>
                      <th>Email</th>
                      <th>Ext.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Admissions Office', 'admissions@vishnu-demo.edu', '101'],
                      ['Controller of Exams', 'exams@vishnu-demo.edu', '114'],
                      ['Accounts & Fee Desk', 'accounts@vishnu-demo.edu', '120'],
                      ['Training & Placement', 'placements@vishnu-demo.edu', '132'],
                      ['IT Portal Helpdesk', 'helpdesk@vishnu-demo.edu', '145'],
                    ].map(([office, mail, ext]) => (
                      <tr key={office}>
                        <td style={{ fontWeight: 600 }}>{office}</td>
                        <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{mail}</td>
                        <td><span className="badge badge-purple">{ext}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
