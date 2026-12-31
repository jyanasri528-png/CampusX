import React from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, Building2, Cpu, Globe, GraduationCap, Library, Microscope, Trophy } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import { DEPARTMENTS } from '../data/seedData';

export default function AboutPage() {
  return (
    <PublicLayout>
      <section className="page-banner">
        <div className="container">
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ddd6fe', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
            Institution Overview
          </div>
          <h1>About Vishnu Engineering College</h1>
          <p>Committed to academic rigor, industry-ready engineering education, and holistic student development. (Sample institutional profile for demonstration.)</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: 34 }}>
            <div className="card" style={{ borderLeft: '5px solid var(--navy-800)' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>Our Vision</h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                To emerge as a center of excellence in engineering and technology education, nurturing globally competent, ethical, and innovative engineers who contribute meaningfully to society.
              </p>
            </div>
            <div className="card" style={{ borderLeft: '5px solid var(--purple-600)' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>Our Mission</h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                Deliver outcome-based technical curricula, foster interdisciplinary research and hands-on lab mastery, strengthen industry partnerships, and cultivate leadership through vibrant campus activities.
              </p>
            </div>
          </div>

          <div className="grid-4" style={{ marginBottom: 42 }}>
            {[
              { icon: GraduationCap, val: '3,200+', lbl: 'Students Enrolled (Sample)' },
              { icon: Award, val: '94%', lbl: 'Placement Record (Sample)' },
              { icon: Building2, val: '7', lbl: 'Academic Departments' },
              { icon: Globe, val: '40+', lbl: 'Industry & Lab Partners' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="kpi-card">
                  <div className="kpi-icon" style={{ background: 'var(--purple-100)', color: 'var(--purple-600)' }}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className="kpi-value">{stat.val}</div>
                    <div className="kpi-label">{stat.lbl}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="section-head">
            <div>
              <div className="eyebrow">Campus Infrastructure</div>
              <h2>World-Class Facilities</h2>
            </div>
          </div>
          <div className="grid-3" style={{ marginBottom: 42 }}>
            {[
              { icon: Cpu, title: 'AI & Computing Centers', desc: 'High-performance GPU workstations, cloud sandboxes, and full-stack software labs.' },
              { icon: Library, title: 'Digital Central Library', desc: 'Access to IEEE journals, e-books, quiet reading pods, and collaborative study rooms.' },
              { icon: Microscope, title: 'Research & Innovation Labs', desc: 'Dedicated spaces for IoT, robotics, VLSI prototyping, and renewable energy projects.' },
              { icon: Trophy, title: 'Sports & Wellness Complex', desc: 'Indoor badminton courts, athletics track, gym, and student recreation lounges.' },
              { icon: BookOpen, title: 'Smart Seminar Halls', desc: 'Multimedia-enabled lecture auditoriums designed for workshops and guest lectures.' },
              { icon: Building2, title: 'Hostels & Campus Transport', desc: 'Safe residential blocks with Wi-Fi connectivity and scheduled city bus routes.' },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="card card-hover">
                  <div className="kpi-icon" style={{ background: 'var(--info-bg)', color: 'var(--info)', marginBottom: 14 }}>
                    <Icon size={22} />
                  </div>
                  <h3 style={{ marginBottom: 6 }}>{f.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{f.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="section-head">
            <div>
              <div className="eyebrow">Academic Programs</div>
              <h2>Departments</h2>
            </div>
            <Link to="/contact" className="btn btn-primary btn-sm">Admissions Inquiry</Link>
          </div>
          <div className="grid-auto">
            {DEPARTMENTS.map((d) => (
              <div key={d.code} className="card" style={{ borderTop: `4px solid ${d.color}` }}>
                <span className="badge badge-purple" style={{ marginBottom: 8 }}>{d.code}</span>
                <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>{d.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>HOD: {d.hod}</p>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: 8 }}>Intake: {d.intake} • Labs: {d.labs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
