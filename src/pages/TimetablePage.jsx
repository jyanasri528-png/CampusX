import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import Modal from '../components/Modal';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';
import { TIME_PERIODS } from '../data/seedData';

export default function TimetablePage() {
  const { timetable, updateTimetableSlot } = useCollege();
  const { showToast } = useToast();
  const depts = Object.keys(timetable);
  const [selectedDept, setSelectedDept] = useState(depts[0] || 'CSE');
  const [editSlot, setEditSlot] = useState(null);
  const [slotText, setSlotText] = useState('');

  const rows = timetable[selectedDept] || [];

  const openEdit = (dayIdx, slotIdx, current) => {
    setEditSlot({ dayIdx, slotIdx, day: rows[dayIdx].day, period: TIME_PERIODS[slotIdx] });
    setSlotText(current);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateTimetableSlot(selectedDept, editSlot.dayIdx, editSlot.slotIdx, slotText.trim() || '—');
    showToast(`Updated ${selectedDept} • ${editSlot.day} (${editSlot.period})`, 'success');
    setEditSlot(null);
  };

  return (
    <PortalLayout title="Class Timetable" subtitle="Weekly schedule across departments — click any period to edit">
      <div className="portal-page-head">
        <div>
          <h1>Weekly Class Timetable ({selectedDept})</h1>
          <p>Switch departments below or click any slot to update the room/subject live.</p>
        </div>
        <button className="btn btn-outline btn-sm no-print" onClick={() => window.print()}>
          <Printer size={15} /> Print Timetable
        </button>
      </div>

      <div className="pills no-print">
        {depts.map((d) => (
          <button key={d} className={`pill ${selectedDept === d ? 'active' : ''}`} onClick={() => setSelectedDept(d)}>
            {d} Department (Sem 5)
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="tt-grid">
            <thead>
              <tr>
                <th style={{ width: 120 }}>Day / Time</th>
                {TIME_PERIODS.map((p) => <th key={p}>{p}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, dayIdx) => (
                <tr key={row.day}>
                  <td className="tt-time">{row.day}</td>
                  {row.slots.map((slot, slotIdx) => {
                    const isBreak = slot.toLowerCase() === 'break';
                    const isLab = slot.toLowerCase().includes('lab');
                    return (
                      <td
                        key={slotIdx}
                        className={`tt-slot ${isLab ? 'lab' : ''}`}
                        style={{
                          cursor: isBreak ? 'default' : 'pointer',
                          background: isBreak ? 'var(--warning-bg)' : undefined,
                          textAlign: isBreak ? 'center' : 'left',
                        }}
                        onClick={() => !isBreak && openEdit(dayIdx, slotIdx, slot)}
                        title={isBreak ? 'Short Break' : 'Click to edit slot'}
                      >
                        <div className="tt-subject" style={{ color: isBreak ? 'var(--warning)' : undefined }}>
                          {slot}
                        </div>
                        {!isBreak && slot !== '—' && (
                          <div className="tt-meta">{isLab ? 'Practical Session' : 'Lecture'}</div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={Boolean(editSlot)} onClose={() => setEditSlot(null)} title="Edit Timetable Slot">
        {editSlot && (
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <strong>{selectedDept}</strong> • {editSlot.day} • {editSlot.period}
            </p>
            <div className="form-group">
              <label className="form-label">Subject &amp; Room</label>
              <input className="form-control" value={slotText} onChange={(e) => setSlotText(e.target.value)} placeholder="e.g., DBMS (A-201)" autoFocus />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-outline" onClick={() => setEditSlot(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Slot</button>
            </div>
          </form>
        )}
      </Modal>
    </PortalLayout>
  );
}
