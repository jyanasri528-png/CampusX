import React, { useMemo, useState } from 'react';
import { CheckCircle2, CreditCard, Download, Plus, Printer, Receipt, Search, Wallet } from 'lucide-react';
import PortalLayout from '../components/PortalLayout';
import KpiCard from '../components/KpiCard';
import Modal from '../components/Modal';
import { useCollege } from '../context/CollegeContext';
import { useToast } from '../context/ToastContext';
import { downloadCsv } from '../utils/csvExport';

export default function FeeManagementPage() {
  const { fees, students, payFee, addFeeInvoice } = useCollege();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [receipt, setReceipt] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ studentId: students[0]?.id || '', category: 'Tuition & Lab Fee (Sem 6)', amount: 48500, dueDate: '2027-02-15' });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return fees.filter((f) => {
      const mQ = !q || f.studentName.toLowerCase().includes(q) || f.rollNo.toLowerCase().includes(q) || f.category.toLowerCase().includes(q);
      const mS = statusFilter === 'All' || f.status === statusFilter;
      return mQ && mS;
    });
  }, [fees, search, statusFilter]);

  const totalBilled = fees.reduce((s, f) => s + Number(f.amount || 0), 0);
  const totalCollected = fees.reduce((s, f) => s + Number(f.paidAmount || 0), 0);
  const totalPending = totalBilled - totalCollected;

  const handlePay = (fee) => {
    const receiptNo = payFee(fee.id);
    showToast(`Payment successful! Receipt ${receiptNo} generated.`, 'success');
    setReceipt({ ...fee, status: 'Paid', paidAmount: fee.amount, paidDate: new Date().toISOString().slice(0, 10), receiptNo });
  };

  const handleAddInvoice = (e) => {
    e.preventDefault();
    const stu = students.find((s) => s.id === form.studentId) || students[0];
    addFeeInvoice({
      studentId: stu.id,
      studentName: stu.name,
      rollNo: stu.rollNo,
      dept: stu.dept,
      category: form.category,
      amount: form.amount,
      dueDate: form.dueDate,
    });
    showToast(`Invoice created for ${stu.name}.`, 'success');
    setAddOpen(false);
  };

  return (
    <PortalLayout title="Fee Management" subtitle="Track tuition payments, pending dues, invoices, and printable receipts">
      <div className="portal-page-head">
        <div>
          <h1>Fee Collection &amp; Payments</h1>
          <p>Simulate instant online fee payments and generate Vishnu Engineering College digital receipts.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn btn-outline btn-sm" onClick={() => {
            downloadCsv('vishnu_fee_report.csv', ['Invoice ID', 'Roll No', 'Student', 'Category', 'Amount', 'Paid', 'Due Date', 'Status', 'Receipt'],
              filtered.map((f) => [f.id, f.rollNo, f.studentName, f.category, f.amount, f.paidAmount, f.dueDate, f.status, f.receiptNo || '']));
            showToast('Exported fee report CSV.', 'success');
          }}><Download size={15} /> Export CSV</button>
          <button className="btn btn-primary btn-sm" onClick={() => setAddOpen(true)}><Plus size={15} /> Create Invoice</button>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 22 }}>
        <KpiCard icon={<Wallet size={22} />} label="Total Fees Billed" value={`₹${totalBilled.toLocaleString('en-IN')}`} bg="var(--purple-100)" color="var(--purple-600)" />
        <KpiCard icon={<CheckCircle2 size={22} />} label="Collected" value={`₹${totalCollected.toLocaleString('en-IN')}`} bg="var(--success-bg)" color="var(--success)" />
        <KpiCard icon={<CreditCard size={22} />} label="Pending Balance" value={`₹${totalPending.toLocaleString('en-IN')}`} bg="var(--danger-bg)" color="var(--danger)" />
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="search-input-wrap">
            <Search size={16} />
            <input placeholder="Search by student, roll number, or fee type..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="form-control" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            <option>Paid</option><option>Pending</option><option>Partial</option><option>Overdue</option>
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Student</th>
                <th>Fee Category</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((f) => (
                <tr key={f.id}>
                  <td><code>{f.id}</code></td>
                  <td>
                    <div style={{ fontWeight: 700 }}>{f.studentName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{f.rollNo} • {f.dept}</div>
                  </td>
                  <td>{f.category}</td>
                  <td>
                    <strong>₹{f.amount.toLocaleString('en-IN')}</strong>
                    {f.paidAmount > 0 && f.paidAmount < f.amount && (
                      <div style={{ fontSize: '0.74rem', color: 'var(--success)' }}>Paid ₹{f.paidAmount.toLocaleString('en-IN')}</div>
                    )}
                  </td>
                  <td>{f.dueDate}</td>
                  <td>
                    <span className={`badge ${f.status === 'Paid' ? 'badge-success' : f.status === 'Overdue' ? 'badge-danger' : 'badge-warning'}`}>
                      {f.status}
                    </span>
                  </td>
                  <td>
                    {f.status === 'Paid' ? (
                      <button className="btn btn-outline btn-sm" onClick={() => setReceipt(f)}><Receipt size={14} /> Receipt</button>
                    ) : (
                      <button className="btn btn-primary btn-sm" onClick={() => handlePay(f)}><CreditCard size={14} /> Pay Now</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Invoice Modal */}
      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Create Fee Invoice">
        <form onSubmit={handleAddInvoice} className="form-grid">
          <div className="form-group full">
            <label className="form-label">Student</label>
            <select className="form-control" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })}>
              {students.map((s) => <option key={s.id} value={s.id}>{s.rollNo} — {s.name}</option>)}
            </select>
          </div>
          <div className="form-group full">
            <label className="form-label">Fee Description</label>
            <input className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
          </div>
          <div className="form-group">
            <label className="form-label">Amount (₹)</label>
            <input type="number" min={100} className="form-control" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
          </div>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input type="date" className="form-control" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required />
          </div>
          <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-outline" onClick={() => setAddOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Create Invoice</button>
          </div>
        </form>
      </Modal>

      {/* Receipt Modal */}
      <Modal isOpen={Boolean(receipt)} onClose={() => setReceipt(null)} title="Fee Payment Receipt">
        {receipt && (
          <div style={{ border: '2px solid var(--navy-900)', borderRadius: 'var(--radius-md)', padding: 20 }}>
            <div style={{ textAlign: 'center', borderBottom: '1px solid var(--border)', paddingBottom: 12, marginBottom: 14 }}>
              <h3 style={{ color: 'var(--navy-900)' }}>VISHNU ENGINEERING COLLEGE</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--purple-600)', fontWeight: 700 }}>Accounts &amp; Finance Office — Sample Digital Receipt</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Receipt No:</span><strong>{receipt.receiptNo}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Student:</span><strong>{receipt.studentName} ({receipt.rollNo})</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Department:</span><strong>{receipt.dept}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Description:</span><strong>{receipt.category}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Paid Date:</span><strong>{receipt.paidDate}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border-strong)', paddingTop: 10, fontSize: '1.08rem' }}>
                <span>Amount Paid:</span><strong style={{ color: 'var(--success)' }}>₹{Number(receipt.amount).toLocaleString('en-IN')}</strong>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }} className="no-print">
              <button className="btn btn-primary btn-sm" onClick={() => window.print()}><Printer size={14} /> Print Receipt</button>
            </div>
          </div>
        )}
      </Modal>
    </PortalLayout>
  );
}
