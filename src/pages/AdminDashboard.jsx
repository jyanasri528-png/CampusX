import React from 'react';
import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Legend,
  PieChart,
  Pie,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Award,
  Bell,
  Building2,
  ClipboardCheck,
  GraduationCap,
  UserCog,
  Users,
  Wallet,
} from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import KpiCard from '../components/KpiCard';
import { useCollege } from '../context/CollegeContext';
import { ATTENDANCE_TREND, DEPARTMENTS, EXAM_PERFORMANCE_BY_DEPT } from '../data/seedData';

export default function AdminDashboard() {
  const { students, faculty, fees, results, announcements } = useCollege();

  const avgAttendance = students.length
    ? Math.round(students.reduce((acc, s) => acc + Number(s.attendancePct || 0), 0) / students.length)
    : 0;
  const passCount = results.filter((r) => r.status === 'Pass').length;
  const passRate = results.length ? Math.round((passCount / results.length) * 100) : 0;

  const totalBilled = fees.reduce((s, f) => s + Number(f.amount || 0), 0);
  const totalCollected = fees.reduce((s, f) => s + Number(f.paidAmount || 0), 0);
  const totalPending = totalBilled - totalCollected;

  const feeChartData = [
    { name: 'Collected', value: totalCollected, color: '#059669' },
    { name: 'Pending / Due', value: totalPending, color: '#7c3aed' },
  ];

  return (
    <PortalLayout
      title="Admin Dashboard"
      subtitle="Vishnu Engineering College • Executive Overview & Campus Analytics"
    >
      <div className="portal-page-head">
        <div>
          <h1>Welcome back, Administrator</h1>
          <p>Real-time snapshot of academics, attendance, examinations, fees, and campus departments.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/students" className="btn btn-primary btn-sm">
            <Users size={15} /> Manage Students
          </Link>
          <Link to="/faculty-management" className="btn btn-outline btn-sm">
            <UserCog size={15} /> Manage Faculty
          </Link>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid-4" style={{ marginBottom: 22 }}>
        <KpiCard icon={<GraduationCap size={22} />} label="Total Students" value={students.length} trend="Active Enrollment" bg="var(--purple-100)" color="var(--purple-600)" />
        <KpiCard icon={<UserCog size={22} />} label="Total Faculty" value={faculty.length} trend="All Departments" bg="var(--info-bg)" color="var(--info)" />
        <KpiCard icon={<Building2 size={22} />} label="Departments" value={DEPARTMENTS.length} trend="B.Tech Programs" bg="var(--success-bg)" color="var(--success)" />
        <KpiCard icon={<ClipboardCheck size={22} />} label="Avg. Attendance" value={`${avgAttendance}%`} trend="Campus Wide" bg="var(--warning-bg)" color="var(--warning)" />
      </div>

      <div className="grid-3" style={{ marginBottom: 22 }}>
        <KpiCard icon={<Award size={22} />} label="Exam Pass Rate" value={`${passRate}%`} trend={`${passCount}/${results.length} records passed`} bg="var(--success-bg)" color="var(--success)" />
        <KpiCard icon={<Wallet size={22} />} label="Fees Collected" value={`₹${(totalCollected / 1000).toFixed(1)}k`} trend={`of ₹${(totalBilled / 1000).toFixed(1)}k billed`} bg="var(--purple-100)" color="var(--purple-600)" />
        <KpiCard icon={<Wallet size={22} />} label="Pending Fee Balance" value={`₹${(totalPending / 1000).toFixed(1)}k`} trend={`${fees.filter((f) => f.status !== 'Paid').length} open invoices`} bg="var(--danger-bg)" color="var(--danger)" />
      </div>

      {/* Charts */}
      <div className="charts-row">
        <div className="card">
          <div className="card-head">
            <h3>Examination Statistics by Department</h3>
            <Link to="/results" className="btn btn-outline btn-sm">Full Results <ArrowRight size={14} /></Link>
          </div>
          <div style={{ width: '100%', height: 290 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={EXAM_PERFORMANCE_BY_DEPT} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="dept" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="passRate" name="Pass Rate (%)" fill="#0a1b44" radius={[6, 6, 0, 0]} />
                <Bar dataKey="avgScore" name="Avg Score (%)" fill="#7c3aed" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Fee Collection Status</h3>
            <Link to="/fees" className="btn btn-outline btn-sm">Manage Fees</Link>
          </div>
          <div style={{ width: '100%', height: 290 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={feeChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={64} outerRadius={96} paddingAngle={4} label>
                  {feeChartData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(val) => `₹${Number(val).toLocaleString('en-IN')}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="card-head">
            <h3>Monthly Attendance Trend</h3>
            <Link to="/attendance" className="btn btn-outline btn-sm">Mark Attendance</Link>
          </div>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ATTENDANCE_TREND} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="attFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6d28d9" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6d28d9" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Area type="monotone" dataKey="attendance" name="Attendance %" stroke="#6d28d9" strokeWidth={3} fill="url(#attFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Bell size={18} color="var(--purple-600)" /> Recent Announcements
            </h3>
            <Link to="/announcements" className="btn btn-outline btn-sm">Post Notice</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {announcements.slice(0, 4).map((ann) => (
              <div key={ann.id} style={{ padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-alt)', borderLeft: `3.5px solid ${ann.priority === 'High' ? 'var(--danger)' : 'var(--purple-600)'}` }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{ann.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 3 }}>
                  {ann.date} • {ann.category} • {ann.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
