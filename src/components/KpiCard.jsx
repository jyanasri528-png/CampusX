import React from 'react';

export default function KpiCard({ icon, label, value, trend, bg = 'var(--purple-100)', color = 'var(--purple-600)' }) {
  return (
    <div className="kpi-card">
      <div className="kpi-icon" style={{ background: bg, color }}>
        {icon}
      </div>
      <div>
        <div className="kpi-value">{value}</div>
        <div className="kpi-label">{label}</div>
        {trend && <div className="kpi-trend" style={{ color }}>{trend}</div>}
      </div>
    </div>
  );
}
