import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import {
  UserPlus, CalendarDays, AlertCircle, Receipt, PlusCircle,
  CheckCircle, Pill, Users, Clock, Bed, IndianRupee,
  PhoneCall, Stethoscope, HeartPulse, PackageCheck, Search
} from 'lucide-react';

export default function ReceptionistDashboard({ currentTab }) {
  const {
    patients, doctors, appointments, billing, emergencyQueue, beds, pharmacy,
    registerPatient, bookAppointment, addEmergencyPatient, updateEmergencyStatus,
    toggleBedStatus, updateInvoiceStatus, addBilling, addNotification, updatePharmacyStock
  } = useContext(AppContext);

  // Patient Registration
  const [patName,    setPatName]    = useState('');
  const [patAge,     setPatAge]     = useState('');
  const [patGender,  setPatGender]  = useState('Male');
  const [patPhone,   setPatPhone]   = useState('');
  const [patEmail,   setPatEmail]   = useState('');
  const [patBlood,   setPatBlood]   = useState('O+');
  const [patAddress, setPatAddress] = useState('');
  const [patRegistered, setPatRegistered] = useState(null);

  // Appointment Booking
  const [selectedPatId, setSelectedPatId] = useState('');
  const [selectedDocId, setSelectedDocId] = useState('');
  const [aptDate,       setAptDate]       = useState('');
  const [aptTime,       setAptTime]       = useState('09:00 AM');
  const [aptReason,     setAptReason]     = useState('');
  const [aptBooked,     setAptBooked]     = useState(null);

  // Emergency
  const [emgName,      setEmgName]      = useState('');
  const [emgAge,       setEmgAge]       = useState('');
  const [emgCondition, setEmgCondition] = useState('');
  const [emgTriage,    setEmgTriage]    = useState('Urgent');

  // Billing
  const [billPatId, setBillPatId] = useState('');
  const [billDesc,  setBillDesc]  = useState('');
  const [billAmt,   setBillAmt]   = useState('');
  const [billCreated, setBillCreated] = useState(null);

  // Patient search filter
  const [patSearch, setPatSearch] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    if (!patName || !patAge || !patPhone || !patEmail) return;
    const newPat = registerPatient({ name: patName, age: parseInt(patAge, 10), gender: patGender, phone: patPhone, email: patEmail, bloodType: patBlood, address: patAddress || 'N/A' });
    setPatRegistered({ name: patName, id: newPat?.id || `pat-${Date.now()}` });
    setPatName(''); setPatAge(''); setPatPhone(''); setPatEmail(''); setPatAddress('');
    setTimeout(() => setPatRegistered(null), 4000);
  };

  const handleBook = (e) => {
    e.preventDefault();
    if (!selectedPatId || !selectedDocId || !aptDate) return;
    const patient = patients.find(p => p.id === selectedPatId);
    const doctor  = doctors.find(d => d.id === selectedDocId);
    if (!patient || !doctor) return;
    bookAppointment({ patientId: selectedPatId, patientName: patient.name, doctorId: selectedDocId, doctorName: doctor.name, specialty: doctor.specialty, date: aptDate, time: aptTime, reason: aptReason || 'Regular Checkup' });
    setAptBooked({ patient: patient.name, doctor: doctor.name, date: aptDate, time: aptTime });
    setSelectedPatId(''); setSelectedDocId(''); setAptDate(''); setAptReason('');
    setTimeout(() => setAptBooked(null), 5000);
  };

  const handleEmergency = (e) => {
    e.preventDefault();
    if (!emgName || !emgCondition) return;
    addEmergencyPatient({ patientName: emgName, age: emgAge ? parseInt(emgAge, 10) : 35, condition: emgCondition, triageLevel: emgTriage });
    setEmgName(''); setEmgAge(''); setEmgCondition('');
  };

  const handleAdmitEmergency = (patient) => {
    const availBed = beds.find(b => b.category === 'Emergency Room' && b.status === 'Available');
    if (!availBed) { addNotification('No emergency beds available!', 'danger'); return; }
    toggleBedStatus(availBed.id, patient.patientName);
    updateEmergencyStatus(patient.id, 'Admitted');
    addNotification(`${patient.patientName} admitted to ${availBed.number}`, 'success');
  };

  const handleCreateBill = (e) => {
    e.preventDefault();
    if (!billPatId || !billDesc || !billAmt) return;
    const patient = patients.find(p => p.id === billPatId);
    if (!patient) return;
    const inv = addBilling({ patientId: billPatId, patientName: patient.name, description: billDesc, amount: parseFloat(billAmt) });
    setBillCreated({ id: inv?.id, patient: patient.name, amount: billAmt });
    setBillPatId(''); setBillDesc(''); setBillAmt('');
    setTimeout(() => setBillCreated(null), 4000);
  };

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(patSearch.toLowerCase()) ||
    p.id.toLowerCase().includes(patSearch.toLowerCase()) ||
    p.phone.includes(patSearch)
  );

  return (
    <div className="animate-fade-in">
      {/* HEADER */}
      <div className="graphic-header" style={{ marginBottom: '28px' }}>
        <div className="graphic-header-overlay" />
        <div className="graphic-header-content">
          <h1>Front-Desk Coordinator</h1>
          <p>Patient admissions • Appointment scheduling • Emergency triage • Billing</p>
        </div>
      </div>

      {/* ════════ QUICK STATS (visible on all tabs) ════════ */}
      <div className="grid-4" style={{ gap: '14px', marginBottom: '24px' }}>
        {[
          { icon: <Users size={20} color="var(--primary)" />,    bg: 'rgba(15,76,129,0.07)',   label: 'Patients',      val: patients.length },
          { icon: <CalendarDays size={20} color="var(--secondary)" />, bg: 'rgba(20,184,166,0.07)', label: 'Appointments',  val: appointments.filter(a => a.status === 'Confirmed').length },
          { icon: <Bed size={20} color="var(--accent)" />,       bg: 'rgba(16,185,129,0.07)',  label: 'Beds Available', val: beds.filter(b => b.status === 'Available').length },
          { icon: <HeartPulse size={20} color="#EF4444" />,      bg: 'rgba(239,68,68,0.07)',   label: 'ER Queue',       val: emergencyQueue.length }
        ].map((s, i) => (
          <div key={i} className="glass-card" style={{ margin: 0, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.icon}</div>
            <div>
              <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{s.label}</p>
              <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.6rem', fontWeight: 800 }}>{s.val}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* ════════ PATIENT REGISTRATION ════════ */}
      {currentTab === 'register' && (
        <div className="grid-3" style={{ gap: '24px', alignItems: 'start' }}>
          {/* Patient list with search */}
          <div className="glass-card" style={{ gridColumn: 'span 2', margin: 0, padding: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={S.cardTitle}><Users size={18} color="var(--primary)" /> Patient Registry</h3>
              <div style={{ position: 'relative', width: '220px' }}>
                <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="form-control" style={{ paddingLeft: '36px', height: '38px', fontSize: '0.85rem' }} placeholder="Search name, ID, phone…" value={patSearch} onChange={e => setPatSearch(e.target.value)} />
              </div>
            </div>
            <div className="custom-table-container">
              <table className="custom-table">
                <thead><tr><th>UHID</th><th>Name</th><th>Age / Gender</th><th>Blood</th><th>Phone</th><th>Address</th></tr></thead>
                <tbody>
                  {filteredPatients.map(p => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 700, color: 'var(--primary-light)' }}>{p.id}</td>
                      <td style={{ fontWeight: 700 }}>{p.name}</td>
                      <td>{p.age} yrs / {p.gender}</td>
                      <td><span className="badge badge-info">{p.bloodType}</span></td>
                      <td style={{ fontSize: '0.85rem' }}>{p.phone}</td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '160px' }}>{p.address}</td>
                    </tr>
                  ))}
                  {filteredPatients.length === 0 && <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px' }}>No patients match your search.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          {/* Registration Form */}
          <div className="glass-card" style={{ margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><UserPlus size={18} color="var(--accent)" /> Register New Patient</h3>
            {patRegistered && (
              <div style={S.successBanner}>
                <CheckCircle size={16} /> Patient <strong>{patRegistered.name}</strong> registered! UHID: <strong>{patRegistered.id}</strong>
              </div>
            )}
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="Rahul Raveendran" value={patName} onChange={e => setPatName(e.target.value)} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Age</label>
                  <input type="number" className="form-control" placeholder="30" value={patAge} onChange={e => setPatAge(e.target.value)} required />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Gender</label>
                  <select className="form-control" value={patGender} onChange={e => setPatGender(e.target.value)} style={{ height: '46px', padding: '10px' }}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Blood Type</label>
                  <select className="form-control" value={patBlood} onChange={e => setPatBlood(e.target.value)} style={{ height: '46px', padding: '10px' }}>
                    {['O+','O-','A+','A-','B+','B-','AB+','AB-'].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-control" placeholder="+91 90000 00000" value={patPhone} onChange={e => setPatPhone(e.target.value)} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" placeholder="rahul.r@email.com" value={patEmail} onChange={e => setPatEmail(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Residential Address</label>
                <input type="text" className="form-control" placeholder="Kowdiar, Thiruvananthapuram" value={patAddress} onChange={e => setPatAddress(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ gap: '7px', padding: '14px' }}>
                <UserPlus size={16} /> Register Patient
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ════════ APPOINTMENT SCHEDULER ════════ */}
      {currentTab === 'scheduler' && (
        <div className="grid-3" style={{ gap: '24px', alignItems: 'start' }}>
          <div className="glass-card" style={{ gridColumn: 'span 2', margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><CalendarDays size={18} color="var(--primary)" /> Live Appointment Booking Desk</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '24px' }}>Complete the form to book a specialist consultation slot.</p>

            {aptBooked && (
              <div style={{ ...S.successBanner, marginBottom: '20px' }}>
                <CheckCircle size={16} /> <strong>{aptBooked.patient}</strong> booked with <strong>{aptBooked.doctor}</strong> on {aptBooked.date} at {aptBooked.time}
              </div>
            )}

            <form onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Step 1 */}
              <div style={S.stepBox}>
                <div style={S.stepNum}>1</div>
                <div style={{ flex: 1 }}>
                  <label className="form-label" style={{ fontSize: '0.95rem', marginBottom: '10px', display: 'block' }}>Select Registered Patient</label>
                  <select className="form-control" value={selectedPatId} onChange={e => setSelectedPatId(e.target.value)} style={{ height: '46px', padding: '10px' }} required>
                    <option value="">— Choose Patient —</option>
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name} (UHID: {p.id})</option>)}
                  </select>
                </div>
              </div>

              {/* Step 2 */}
              <div style={S.stepBox}>
                <div style={{ ...S.stepNum, background: 'var(--secondary)' }}>2</div>
                <div style={{ flex: 1 }}>
                  <label className="form-label" style={{ fontSize: '0.95rem', marginBottom: '10px', display: 'block' }}>Assign Specialist</label>
                  <select className="form-control" value={selectedDocId} onChange={e => setSelectedDocId(e.target.value)} style={{ height: '46px', padding: '10px' }} required>
                    <option value="">— Select Doctor —</option>
                    {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialty} • {d.room})</option>)}
                  </select>
                </div>
              </div>

              {/* Step 3 */}
              <div style={S.stepBox}>
                <div style={{ ...S.stepNum, background: 'var(--accent)' }}>3</div>
                <div style={{ flex: 1 }}>
                  <label className="form-label" style={{ fontSize: '0.95rem', marginBottom: '10px', display: 'block' }}>Date, Time & Reason</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Consultation Date</label>
                      <input type="date" className="form-control" value={aptDate} onChange={e => setAptDate(e.target.value)} required />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Time Slot</label>
                      <select className="form-control" value={aptTime} onChange={e => setAptTime(e.target.value)} style={{ height: '46px', padding: '10px' }}>
                        {['08:30 AM','09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','01:00 PM','02:00 PM','02:30 PM','03:00 PM','04:00 PM'].map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Chief Complaint / Symptoms</label>
                    <input type="text" className="form-control" placeholder="e.g. Persistent cough, routine cardiology follow-up" value={aptReason} onChange={e => setAptReason(e.target.value)} required />
                  </div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ padding: '16px', fontSize: '1rem', gap: '8px' }}>
                <CheckCircle size={17} /> Confirm Consultation Booking
              </button>
            </form>
          </div>

          {/* Right: Upcoming Bookings */}
          <div className="glass-card" style={{ margin: 0, padding: '28px', maxHeight: '600px', overflowY: 'auto' }}>
            <h3 style={S.cardTitle}><Clock size={18} color="var(--secondary)" /> Upcoming Registry</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              {appointments.map(apt => (
                <div key={apt.id} className="glass-card" style={{ margin: 0, padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: '6px', borderLeft: `4px solid ${apt.status === 'Confirmed' ? 'var(--accent)' : apt.status === 'Completed' ? 'var(--text-muted)' : 'var(--warning)'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>{apt.date} • {apt.time}</span>
                    <span className={`badge ${apt.status === 'Confirmed' ? 'badge-success' : apt.status === 'Completed' ? 'badge-info' : 'badge-warning'}`}>{apt.status}</span>
                  </div>
                  <h4 style={{ fontWeight: 700, fontSize: '0.9rem' }}>{apt.patientName}</h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{apt.doctorName} • {apt.specialty}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{apt.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ════════ EMERGENCY QUEUE ════════ */}
      {currentTab === 'emergency' && (
        <div className="grid-3" style={{ gap: '24px', alignItems: 'start' }}>
          <div className="glass-card" style={{ gridColumn: 'span 2', margin: 0, padding: '28px' }}>
            <h3 style={{ ...S.cardTitle, color: '#EF4444' }}><HeartPulse size={18} color="#EF4444" /> Active ER Triage Queue</h3>
            <div className="custom-table-container">
              <table className="custom-table">
                <thead><tr><th>Arrived</th><th>Patient Name</th><th>Age</th><th>Triage</th><th>Condition</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {emergencyQueue.map(item => (
                    <tr key={item.id}>
                      <td style={{ fontWeight: 700, color: 'var(--primary-light)' }}>{item.arrivedTime}</td>
                      <td style={{ fontWeight: 700 }}>{item.patientName}</td>
                      <td>{item.age} yrs</td>
                      <td><span className={`badge ${item.triageLevel === 'Critical' ? 'badge-danger' : item.triageLevel === 'Urgent' ? 'badge-warning' : 'badge-info'}`}>{item.triageLevel}</span></td>
                      <td style={{ fontSize: '0.85rem', maxWidth: '180px' }}>{item.condition}</td>
                      <td><span className={`badge ${item.status === 'Admitted' ? 'badge-success' : 'badge-warning'}`}>{item.status}</span></td>
                      <td>
                        {item.status !== 'Admitted' ? (
                          <button onClick={() => handleAdmitEmergency(item)} className="btn btn-secondary" style={{ padding: '7px 12px', fontSize: '0.78rem', gap: '5px' }}>
                            <Bed size={13} /> Admit ER
                          </button>
                        ) : (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--accent)', fontSize: '0.82rem', fontWeight: 600 }}><CheckCircle size={13} /> Admitted</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Log Emergency Form */}
          <div className="glass-card" style={{ margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><AlertCircle size={18} color="#EF4444" /> Log Emergency Admit</h3>
            <form onSubmit={handleEmergency} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
              <div className="form-group">
                <label className="form-label">Patient Name</label>
                <input type="text" className="form-control" placeholder="Ramesh Kumar" value={emgName} onChange={e => setEmgName(e.target.value)} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Estimated Age</label>
                  <input type="number" className="form-control" placeholder="42" value={emgAge} onChange={e => setEmgAge(e.target.value)} />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Triage Priority</label>
                  <select className="form-control" value={emgTriage} onChange={e => setEmgTriage(e.target.value)} style={{ height: '46px', padding: '10px' }}>
                    <option>Critical</option><option>Urgent</option><option>Non-urgent</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Presenting Symptoms</label>
                <textarea className="form-control" rows={3} placeholder="e.g. Severe chest pain, shortness of breath…" value={emgCondition} onChange={e => setEmgCondition(e.target.value)} required style={{ resize: 'vertical' }} />
              </div>
              <button type="submit" className="btn btn-secondary" style={{ gap: '7px', padding: '14px' }}>
                <AlertCircle size={16} /> Register ER Priority
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ════════ PHARMACY STOCK ════════ */}
      {currentTab === 'pharmacy' && (
        <div className="grid-3" style={{ gap: '24px', alignItems: 'start' }}>
          <div className="glass-card" style={{ gridColumn: 'span 2', margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><Pill size={18} color="var(--primary)" /> Sanjeevani Pharmacy Stock Levels</h3>
            <div className="custom-table-container">
              <table className="custom-table">
                <thead><tr><th>#</th><th>Medication Name</th><th>Category</th><th>Unit Price</th><th>Stock</th><th>Status</th></tr></thead>
                <tbody>
                  {pharmacy.map((med, idx) => {
                    const status = med.stock === 0 ? 'Out of Stock' : med.stock < 50 ? 'Low Stock' : 'In Stock';
                    return (
                      <tr key={med.id}>
                        <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{idx + 1}</td>
                        <td style={{ fontWeight: 700 }}>{med.name}</td>
                        <td style={{ fontSize: '0.82rem' }}>{med.category}</td>
                        <td style={{ fontWeight: 700 }}>₹{med.price.toFixed(2)}</td>
                        <td style={{ fontWeight: 600, color: med.stock < 50 ? 'var(--warning)' : 'var(--text-main)' }}>{med.stock} {med.unit}</td>
                        <td><span className={`badge ${med.stock === 0 ? 'badge-danger' : med.stock < 50 ? 'badge-warning' : 'badge-success'}`}>{status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-card" style={{ margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><PackageCheck size={18} color="var(--accent)" /> Adjust Stock</h3>
            <form onSubmit={e => {
              e.preventDefault();
              const medId = e.target.medSelect.value;
              const qty   = parseInt(e.target.medQty.value, 10);
              const action= e.target.medAction.value;
              if (!medId || isNaN(qty) || qty <= 0) return;
              updatePharmacyStock(medId, qty * (action === 'restock' ? 1 : -1));
              e.target.reset();
            }} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
              <div className="form-group">
                <label className="form-label">Select Medication</label>
                <select name="medSelect" className="form-control" style={{ height: '46px', padding: '10px' }} required>
                  <option value="">— Choose Medicine —</option>
                  {pharmacy.map(m => <option key={m.id} value={m.id}>{m.name} (Stock: {m.stock})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Adjustment Type</label>
                <select name="medAction" className="form-control" style={{ height: '46px', padding: '10px' }}>
                  <option value="restock">Restock (Add Stock)</option>
                  <option value="dispense">Dispense (Deduct Stock)</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Quantity</label>
                <input type="number" name="medQty" className="form-control" placeholder="50" min="1" required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ gap: '7px', padding: '14px' }}>
                <PackageCheck size={16} /> Save Adjustment
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ════════ BILLING & INVOICES ════════ */}
      {currentTab === 'billing' && (
        <div className="grid-3" style={{ gap: '24px', alignItems: 'start' }}>
          <div className="glass-card" style={{ gridColumn: 'span 2', margin: 0, padding: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={S.cardTitle}><Receipt size={18} color="var(--primary)" /> Outstanding & Settled Accounts</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={S.revPill}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>COLLECTED</span>
                  <span style={{ fontWeight: 800, color: 'var(--accent)' }}>₹{billing.filter(i => i.status === 'Paid').reduce((a, b) => a + b.amount, 0).toLocaleString('en-IN')}</span>
                </div>
                <div style={S.revPill}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>OUTSTANDING</span>
                  <span style={{ fontWeight: 800, color: 'var(--warning)' }}>₹{billing.filter(i => i.status === 'Unpaid').reduce((a, b) => a + b.amount, 0).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
            <div className="custom-table-container">
              <table className="custom-table">
                <thead><tr><th>Invoice ID</th><th>Patient</th><th>Date</th><th>Treatment</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {billing.map(inv => (
                    <tr key={inv.id}>
                      <td style={{ fontWeight: 700, color: 'var(--primary-light)' }}>{inv.id}</td>
                      <td style={{ fontWeight: 700 }}>{inv.patientName}</td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{inv.date}</td>
                      <td style={{ fontSize: '0.82rem', maxWidth: '160px' }}>{inv.description}</td>
                      <td style={{ fontWeight: 800 }}>₹{inv.amount.toFixed(2)}</td>
                      <td><span className={`badge ${inv.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>{inv.status}</span></td>
                      <td>
                        {inv.status === 'Unpaid' ? (
                          <button onClick={() => updateInvoiceStatus(inv.id, 'Paid')} className="btn btn-accent" style={{ padding: '7px 12px', fontSize: '0.78rem', gap: '5px' }}>
                            <IndianRupee size={13} /> Collect
                          </button>
                        ) : (
                          <span style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle size={13} /> Paid</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Issue Bill Form */}
          <div className="glass-card" style={{ margin: 0, padding: '28px' }}>
            <h3 style={S.cardTitle}><IndianRupee size={18} color="var(--primary)" /> Issue Hospital Bill</h3>
            {billCreated && (
              <div style={S.successBanner}>
                <CheckCircle size={15} /> Invoice <strong>{billCreated.id}</strong> for <strong>{billCreated.patient}</strong> (₹{billCreated.amount}) issued!
              </div>
            )}
            <form onSubmit={handleCreateBill} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
              <div className="form-group">
                <label className="form-label">Select Patient</label>
                <select className="form-control" value={billPatId} onChange={e => setBillPatId(e.target.value)} style={{ height: '46px', padding: '10px' }} required>
                  <option value="">— Select Patient —</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Treatment / Service Description</label>
                <input type="text" className="form-control" placeholder="e.g. Consultation & blood panel" value={billDesc} onChange={e => setBillDesc(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Total Amount (₹)</label>
                <input type="number" className="form-control" placeholder="850" min="1" value={billAmt} onChange={e => setBillAmt(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ gap: '7px', padding: '14px' }}>
                <Receipt size={16} /> Issue Invoice
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const S = {
  cardTitle: { fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' },
  stepBox:   { display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '20px', background: 'rgba(15,76,129,0.02)', border: '1px solid var(--border)', borderRadius: '10px' },
  stepNum:   { width: '30px', height: '30px', borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.82rem', flexShrink: 0, marginTop: '2px' },
  successBanner: { display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.08)', border: '1px solid var(--accent)', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', color: 'var(--accent)', fontWeight: 600, fontSize: '0.84rem', flexWrap: 'wrap' },
  revPill:   { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', padding: '8px 14px', background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '10px', gap: '2px' }
};
