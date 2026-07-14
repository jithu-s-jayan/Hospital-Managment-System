import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import {
  Users, Bed, TrendingUp, Calendar, AlertTriangle, PlusCircle,
  CheckCircle, Activity, IndianRupee, Stethoscope, ShieldAlert,
  Building2, Clock, BarChart3, HeartPulse, FlaskConical
} from 'lucide-react';

export default function AdminDashboard({ currentTab }) {
  const {
    patients, doctors, appointments, billing, beds,
    emergencyQueue, addDoctor, toggleBedStatus, pharmacy, labReports
  } = useContext(AppContext);

  // Doctor form state
  const [docName,     setDocName]     = useState('');
  const [docSpecialty,setDocSpecialty]= useState('Cardiology');
  const [docRoom,     setDocRoom]     = useState('');
  const [docEmail,    setDocEmail]    = useState('');
  const [docPhone,    setDocPhone]    = useState('');
  const [docSchedule, setDocSchedule] = useState('');
  const [docDutyDays, setDocDutyDays] = useState('');
  const [docDutyHours,setDocDutyHours]= useState('');
  const [docAdded,    setDocAdded]    = useState(false);

  const [bedFilter, setBedFilter] = useState('All');

  // Revenue
  const totalRevenue   = billing.filter(i => i.status === 'Paid').reduce((a, b) => a + b.amount, 0);
  const pendingRevenue = billing.filter(i => i.status === 'Unpaid').reduce((a, b) => a + b.amount, 0);
  const totalBeds      = beds.length;
  const occupiedBeds   = beds.filter(b => b.status === 'Occupied').length;
  const occupancyRate  = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;
  const criticalCases  = emergencyQueue.filter(e => e.triageLevel === 'Critical').length;
  const lowStockMeds   = pharmacy.filter(m => m.stock < 50).length;

  const handleAddDoctor = (e) => {
    e.preventDefault();
    if (!docName || !docRoom || !docEmail) return;
    addDoctor({
      name: docName, specialty: docSpecialty, room: docRoom,
      email: docEmail, phone: docPhone || '+91 98765 40000',
      schedule: docSchedule || 'Mon–Fri (9 AM – 5 PM)',
      dutyDays: docDutyDays || 'Mon–Fri',
      dutyHours: docDutyHours || '09:00 AM – 05:00 PM',
      roundsTime: 'General Ward: 10:00 AM',
      qualification: 'MBBS, MD', experience: '—', registrationNo: '—', department: docSpecialty
    });
    setDocAdded(true);
    setDocName(''); setDocRoom(''); setDocEmail(''); setDocPhone('');
    setDocSchedule(''); setDocDutyDays(''); setDocDutyHours('');
    setTimeout(() => setDocAdded(false), 3000);
  };

  // Chart bars from billing amounts
  const maxAmt = Math.max(...billing.map(b => b.amount), 1);

  return (
    <div className="animate-fade-in">
      {/* HEADER */}
      <div className="graphic-header" style={{ marginBottom: '28px' }}>
        <div className="graphic-header-overlay" />
        <div className="graphic-header-content">
          <h1>Administration Command Centre</h1>
          <p>Sanjeevani Care Hospital • Real-time clinical resource monitoring & operations</p>
        </div>
      </div>

      {/* ════════ OVERVIEW TAB ════════ */}
      {currentTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* KPI Row */}
          <div className="grid-4" style={{ gap: '16px' }}>
            {[
              { icon: <Users size={22} color="var(--primary)" />,    bg: 'rgba(15,76,129,0.08)',   label: 'Registered Patients', val: patients.length, sub: `+${Math.max(0, patients.length - 3)} this month` },
              { icon: <Stethoscope size={22} color="var(--secondary)" />, bg: 'rgba(20,184,166,0.08)', label: 'Specialist Doctors',  val: doctors.length,  sub: `${doctors.length} departments active` },
              { icon: <Calendar size={22} color="var(--accent)" />,   bg: 'rgba(16,185,129,0.08)',  label: "Today's Bookings",    val: appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length || appointments.filter(a => a.status === 'Confirmed').length, sub: 'Confirmed appointments' },
              { icon: <IndianRupee size={22} color="var(--warning)" />, bg: 'rgba(245,158,11,0.08)', label: 'Revenue Collected',   val: `₹${totalRevenue.toLocaleString('en-IN')}`, sub: `₹${pendingRevenue.toLocaleString('en-IN')} outstanding` }
            ].map((kpi, i) => (
              <div key={i} className="glass-card" style={{ margin: 0, padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: kpi.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {kpi.icon}
                </div>
                <div>
                  <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{kpi.label}</p>
                  <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.7rem', fontWeight: 800, color: 'var(--text-main)', margin: '2px 0 4px' }}>{kpi.val}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{kpi.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Secondary KPIs */}
          <div className="grid-4" style={{ gap: '16px' }}>
            {[
              { label: 'Bed Occupancy',   val: `${occupancyRate}%`,    sub: `${occupiedBeds}/${totalBeds} beds occupied`, color: occupancyRate > 80 ? '#EF4444' : 'var(--accent)', icon: <Bed size={18} /> },
              { label: 'Critical ER',     val: criticalCases,           sub: 'active critical cases', color: '#EF4444', icon: <HeartPulse size={18} /> },
              { label: 'Low Stock Drugs', val: lowStockMeds,            sub: 'medications to reorder', color: 'var(--warning)', icon: <FlaskConical size={18} /> },
              { label: 'Lab Reports',     val: labReports.filter(r => r.status === 'Pending').length, sub: 'pending review', color: 'var(--secondary)', icon: <Activity size={18} /> }
            ].map((s, i) => (
              <div key={i} className="glass-card" style={{ margin: 0, padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', borderTop: `3px solid ${s.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: s.color }}>{s.icon}<span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</span></div>
                <p style={{ fontFamily: 'var(--font-header)', fontSize: '2rem', fontWeight: 800, color: s.color }}>{s.val}</p>
                <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid-2" style={{ gap: '24px' }}>

            {/* Revenue Chart */}
            <div className="glass-card" style={{ margin: 0, padding: '28px' }}>
              <h3 style={S.cardTitle}><BarChart3 size={18} color="var(--primary)" /> Billing Overview</h3>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} /> Paid
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--warning)', display: 'inline-block' }} /> Unpaid
                </div>
              </div>

              {/* Bar Chart */}
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', height: '160px', marginBottom: '8px' }}>
                {billing.slice(0, 6).map((inv, i) => {
                  const h = Math.round((inv.amount / maxAmt) * 140);
                  return (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '100%', height: `${h}px`, background: inv.status === 'Paid' ? 'var(--accent)' : 'var(--warning)', borderRadius: '6px 6px 0 0', transition: 'height 0.4s', minHeight: '8px', position: 'relative' }}>
                        <span style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>₹{inv.amount}</span>
                      </div>
                      <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: '1.2' }}>{inv.patientName.split(' ')[0]}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>TOTAL BILLED</p>
                  <p style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-main)' }}>₹{(totalRevenue + pendingRevenue).toLocaleString('en-IN')}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>COLLECTION RATE</p>
                  <p style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent)' }}>{totalRevenue + pendingRevenue > 0 ? Math.round((totalRevenue / (totalRevenue + pendingRevenue)) * 100) : 0}%</p>
                </div>
              </div>
            </div>

            {/* Emergency Triage */}
            <div className="glass-card" style={{ margin: 0, padding: '28px', maxHeight: '420px', overflowY: 'auto' }}>
              <h3 style={{ ...S.cardTitle, marginBottom: '16px' }}><ShieldAlert size={18} color="#EF4444" /> Emergency Triage Radar</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {emergencyQueue.map(item => (
                  <div key={item.id} className="glass-card" style={{ margin: 0, padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: `4px solid ${item.triageLevel === 'Critical' ? '#EF4444' : item.triageLevel === 'Urgent' ? 'var(--warning)' : 'var(--primary-light)'}` }}>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.92rem' }}>{item.patientName} <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.8rem' }}>(Age {item.age})</span></p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '3px' }}>{item.condition}</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                      <span className={`badge ${item.triageLevel === 'Critical' ? 'badge-danger' : item.triageLevel === 'Urgent' ? 'badge-warning' : 'badge-info'}`}>{item.triageLevel}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.arrivedTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ════════ BED MANAGEMENT TAB ════════ */}
      {currentTab === 'beds' && (
        <div className="glass-card" style={{ margin: 0, padding: '28px' }}>
          {/* Summary Pills */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
            {[
              { label: 'Total Beds',  val: totalBeds,   color: 'var(--primary-light)' },
              { label: 'Occupied',    val: occupiedBeds, color: '#EF4444' },
              { label: 'Available',   val: totalBeds - occupiedBeds, color: 'var(--accent)' },
              { label: 'Occupancy',   val: `${occupancyRate}%`, color: 'var(--warning)' }
            ].map((p, i) => (
              <div key={i} style={{ padding: '10px 20px', borderRadius: '24px', background: 'var(--background)', border: '1px solid var(--border)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Bed size={14} color={p.color} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>{p.label}:</span>
                <span style={{ fontWeight: 800, color: p.color }}>{p.val}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
            <div>
              <h3 style={S.cardTitle}>Clinical Bed Occupancy Map</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '-8px' }}>Click any bed card to toggle its occupancy status in real-time.</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['All', 'ICU', 'General Ward', 'Emergency Room', 'Pediatrics Ward'].map(f => (
                <button key={f} onClick={() => setBedFilter(f)} style={{ padding: '8px 16px', border: '1px solid', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-body)', transition: 'var(--transition)', backgroundColor: bedFilter === f ? 'var(--primary)' : 'transparent', color: bedFilter === f ? '#fff' : 'var(--text-main)', borderColor: bedFilter === f ? 'var(--primary)' : 'var(--border)' }}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-4" style={{ gap: '16px' }}>
            {beds.filter(b => bedFilter === 'All' || b.category === bedFilter).map(bed => {
              const occupied = bed.status === 'Occupied';
              return (
                <div key={bed.id} onClick={() => toggleBedStatus(bed.id)} className="glass-card" style={{ margin: 0, padding: '20px', cursor: 'pointer', borderWidth: '1.5px', borderColor: occupied ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)', background: occupied ? 'rgba(239,68,68,0.02)' : 'rgba(16,185,129,0.02)', transition: 'all 0.2s', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{bed.category}</span>
                    <span className={`badge ${occupied ? 'badge-danger' : 'badge-success'}`}>{bed.status}</span>
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-header)', fontSize: '1.3rem', fontWeight: 800 }}>{bed.number}</h4>
                  <p style={{ fontSize: '0.8rem', borderTop: '1px solid var(--border)', paddingTop: '10px', color: occupied ? 'var(--text-main)' : 'var(--accent)', fontWeight: occupied ? 600 : 500 }}>
                    {occupied ? `Patient: ${bed.patientName}` : 'Ready for Admission'}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ════════ DOCTOR MANAGEMENT TAB ════════ */}
      {currentTab === 'doctors' && (
        <div className="grid-3" style={{ gap: '24px', alignItems: 'start' }}>
          {/* Specialist Roster */}
          <div className="glass-card" style={{ gridColumn: 'span 2', margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><Stethoscope size={18} color="var(--primary)" /> Medical Specialists Roster</h3>
            <div className="custom-table-container">
              <table className="custom-table">
                <thead><tr><th>Doctor Name</th><th>Specialty</th><th>Qualification</th><th>Clinic Room</th><th>Duty Days</th><th>Duty Hours</th></tr></thead>
                <tbody>
                  {doctors.map(doc => (
                    <tr key={doc.id}>
                      <td style={{ fontWeight: 700 }}>{doc.name}</td>
                      <td><span className="badge badge-info">{doc.specialty}</span></td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{doc.qualification || 'MBBS, MD'}</td>
                      <td>{doc.room}</td>
                      <td style={{ fontSize: '0.82rem' }}>{doc.dutyDays || doc.schedule || '—'}</td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{doc.dutyHours || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Doctor Form */}
          <div className="glass-card" style={{ margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><PlusCircle size={18} color="var(--accent)" /> Onboard Specialist</h3>
            {docAdded && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.08)', border: '1px solid var(--accent)', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', color: 'var(--accent)', fontWeight: 600, fontSize: '0.88rem' }}>
                <CheckCircle size={16} /> Specialist added successfully!
              </div>
            )}
            <form onSubmit={handleAddDoctor} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '4px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="Dr. Rajesh Sharma" value={docName} onChange={e => setDocName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Specialty Department</label>
                <select className="form-control" value={docSpecialty} onChange={e => setDocSpecialty(e.target.value)} style={{ height: '46px', padding: '10px' }}>
                  {['Cardiology','Pediatrics','Neurology','Orthopedics','General Medicine','Dermatology','Gynecology','Ophthalmology','Radiology','Psychiatry','ENT','Oncology'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Clinic Room</label>
                  <input type="text" className="form-control" placeholder="Clinic 204" value={docRoom} onChange={e => setDocRoom(e.target.value)} required />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-control" placeholder="+91 98765 00000" value={docPhone} onChange={e => setDocPhone(e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Contact Email</label>
                <input type="email" className="form-control" placeholder="doctor@sanjeevani.com" value={docEmail} onChange={e => setDocEmail(e.target.value)} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Duty Days</label>
                  <input type="text" className="form-control" placeholder="Mon, Wed, Fri" value={docDutyDays} onChange={e => setDocDutyDays(e.target.value)} />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Duty Hours</label>
                  <input type="text" className="form-control" placeholder="09:00 – 14:00" value={docDutyHours} onChange={e => setDocDutyHours(e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Weekly Schedule Note</label>
                <input type="text" className="form-control" placeholder="Mon, Tue, Wed (10 AM - 3 PM)" value={docSchedule} onChange={e => setDocSchedule(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', gap: '7px', padding: '14px' }}>
                <PlusCircle size={16} /> Register Specialist
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ════════ REVENUE TAB ════════ */}
      {currentTab === 'revenue' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Revenue KPIs */}
          <div className="grid-3" style={{ gap: '20px' }}>
            {[
              { label: 'Settled Revenue',      val: `₹${totalRevenue.toLocaleString('en-IN')}`,                    sub: `${billing.filter(i => i.status === 'Paid').length} invoices paid`,    color: 'var(--accent)',  bg: 'rgba(16,185,129,0.06)' },
              { label: 'Outstanding Dues',      val: `₹${pendingRevenue.toLocaleString('en-IN')}`,                  sub: `${billing.filter(i => i.status === 'Unpaid').length} pending invoices`, color: 'var(--warning)', bg: 'rgba(245,158,11,0.06)' },
              { label: 'Total Billed Ledger',   val: `₹${(totalRevenue + pendingRevenue).toLocaleString('en-IN')}`, sub: `${billing.length} total transactions`,                                  color: 'var(--primary-light)', bg: 'rgba(15,76,129,0.06)' }
            ].map((r, i) => (
              <div key={i} className="glass-card" style={{ margin: 0, padding: '28px', background: r.bg, borderTop: `3px solid ${r.color}` }}>
                <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{r.label}</p>
                <h2 style={{ fontFamily: 'var(--font-header)', fontSize: '2rem', fontWeight: 800, color: r.color, margin: '10px 0 6px' }}>{r.val}</h2>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{r.sub}</p>
              </div>
            ))}
          </div>

          {/* Billing Table */}
          <div className="glass-card" style={{ margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><IndianRupee size={18} color="var(--primary)" /> Invoicing Ledger</h3>
            <div className="custom-table-container">
              <table className="custom-table">
                <thead><tr><th>Invoice ID</th><th>Patient</th><th>Date</th><th>Treatment</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  {billing.map(inv => (
                    <tr key={inv.id}>
                      <td style={{ fontWeight: 700, color: 'var(--primary-light)' }}>{inv.id}</td>
                      <td style={{ fontWeight: 700 }}>{inv.patientName}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{inv.date}</td>
                      <td style={{ fontSize: '0.85rem' }}>{inv.description}</td>
                      <td style={{ fontWeight: 800, color: 'var(--text-main)' }}>₹{inv.amount.toFixed(2)}</td>
                      <td><span className={`badge ${inv.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>{inv.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const S = {
  cardTitle: { fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }
};
