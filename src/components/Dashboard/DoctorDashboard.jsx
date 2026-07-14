import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import {
  Calendar, ClipboardList, CheckCircle, Plus, Trash2,
  Award, Clock, MapPin, ShieldAlert, Heart, Printer,
  RefreshCw, Users, Stethoscope, ActivitySquare, Phone, Mail,
  BadgeCheck, BookOpen, Hash, Building2, FlaskConical, Eye
} from 'lucide-react';

export default function DoctorDashboard({ currentTab, onNavigateTab }) {
  const {
    user,
    doctors,
    patients,
    appointments,
    prescriptions,
    labReports,
    pharmacy,
    addPrescription,
    addNotification,
    updateLabReportStatus
  } = useContext(AppContext);

  // Resolve doctor record — match by ID first, then email
  const myDoctorInfo = doctors.find(d => d.id === user?.id)
    || doctors.find(d => d.email?.toLowerCase() === user?.email?.toLowerCase())
    || doctors[0];

  const docName        = user?.name           || myDoctorInfo?.name        || '—';
  const docSpec        = user?.specialty      || myDoctorInfo?.specialty    || '—';
  const docRoom        = user?.room           || myDoctorInfo?.room         || '—';
  const docPhone       = user?.phone          || myDoctorInfo?.phone        || '—';
  const docEmail       = user?.email          || myDoctorInfo?.email        || '—';
  const docDays        = user?.dutyDays       || myDoctorInfo?.dutyDays     || '—';
  const docHours       = user?.dutyHours      || myDoctorInfo?.dutyHours    || '—';
  const docRounds      = user?.roundsTime     || myDoctorInfo?.roundsTime   || '—';
  const docQual        = user?.qualification  || myDoctorInfo?.qualification || 'MBBS, MD';
  const docExp         = user?.experience     || myDoctorInfo?.experience   || '—';
  const docRegNo       = user?.registrationNo || myDoctorInfo?.registrationNo|| '—';
  const docDepartment  = user?.department     || myDoctorInfo?.department   || docSpec;

  // Filtered data
  const myAppointments  = appointments.filter(apt => apt.doctorId === user?.id || apt.doctorName === docName);
  const myPrescriptions = prescriptions.filter(rx  => rx.doctorName  === docName);
  const myLabReports    = labReports.filter(rep    => rep.doctorName  === docName);

  // ── Prescription form state ──
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedMedId,     setSelectedMedId]     = useState('');
  const [medDosage,         setMedDosage]         = useState('1 tablet');
  const [medFrequency,      setMedFrequency]      = useState('Twice daily');
  const [medDuration,       setMedDuration]       = useState('5 days');
  const [prescriptionItems, setPrescriptionItems] = useState([]);
  const [confirmedRx,       setConfirmedRx]       = useState(null);
  const [diagnosisNote,     setDiagnosisNote]     = useState('');

  const handleAddMedication = () => {
    if (!selectedMedId) { addNotification('Select a medication first.', 'warning'); return; }
    const med = pharmacy.find(p => p.id === selectedMedId);
    if (!med) return;
    if (prescriptionItems.some(item => item.id === med.id)) { addNotification('Already added.', 'warning'); return; }
    setPrescriptionItems(prev => [...prev, { id: med.id, name: med.name, category: med.category, dosage: medDosage, frequency: medFrequency, duration: medDuration }]);
    setSelectedMedId(''); setMedDosage('1 tablet'); setMedFrequency('Twice daily'); setMedDuration('5 days');
  };

  const handleRemoveMedication = (id) => setPrescriptionItems(prev => prev.filter(item => item.id !== id));

  const handleIssuePrescription = (e) => {
    e.preventDefault();
    if (!selectedPatientId || prescriptionItems.length === 0) return;
    const patientObj = patients.find(p => p.id === selectedPatientId);
    if (!patientObj) return;
    const rxId = `SCH-RX-${Date.now().toString().slice(-8)}`;
    addPrescription({ patientId: selectedPatientId, patientName: patientObj.name, doctorName: docName, medications: prescriptionItems });
    setConfirmedRx({
      rxId, patientName: patientObj.name, patientId: selectedPatientId,
      patientAge: patientObj.age, patientBlood: patientObj.bloodType,
      patientAddress: patientObj.address,
      doctorName: docName, specialty: docSpec, department: docDepartment,
      qualification: docQual, registrationNo: docRegNo, room: docRoom,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
      medications: prescriptionItems, diagnosis: diagnosisNote
    });
    setSelectedPatientId(''); setPrescriptionItems([]); setDiagnosisNote('');
    addNotification(`Prescription issued to ${patientObj.name}`, 'success');
  };

  const handleInitiatePrescription = (patientId) => {
    setSelectedPatientId(patientId);
    setConfirmedRx(null);
    if (onNavigateTab) onNavigateTab('prescriptions');
  };

  return (
    <div className="animate-fade-in">
      {/* HEADER */}
      <div className="graphic-header" style={{ borderLeft: '6px solid var(--primary-light)', marginBottom: '28px' }}>
        <div className="graphic-header-overlay" />
        <div className="graphic-header-content">
          <h1>Welcome, {docName}</h1>
          <p>{docSpec} • {docDepartment} • Clinical Console</p>
        </div>
      </div>

      {/* ═══════════════ MY ROSTER & PROFILE ═══════════════ */}
      {currentTab === 'dashboard' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Stats Strip */}
          <div className="grid-4" style={{ gap: '16px' }}>
            {[
              { num: myAppointments.length,  label: 'Consultations',       color: 'var(--primary-light)', icon: <Calendar size={20} /> },
              { num: myPrescriptions.length, label: 'Prescriptions Issued', color: 'var(--secondary)',     icon: <ClipboardList size={20} /> },
              { num: myLabReports.length,    label: 'Lab Reports',          color: 'var(--accent)',         icon: <FlaskConical size={20} /> },
              { num: docExp,                 label: 'Experience',           color: 'var(--warning)',         icon: <Award size={20} /> }
            ].map((s, i) => (
              <div key={i} className="glass-card" style={S.statCard}>
                <span style={{ color: s.color }}>{s.icon}</span>
                <span style={{ ...S.statNum, color: s.color }}>{s.num}</span>
                <span style={S.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Duty Roster + Profile */}
          <div className="grid-2" style={{ gap: '24px' }}>

            {/* Duty Roster */}
            <div className="glass-card" style={{ margin: 0, padding: '28px', borderTop: '4px solid var(--primary)' }}>
              <h3 style={S.cardTitle}><Award size={18} color="var(--primary)" /> Clinic Duty Roster</h3>
              <div style={S.rosterList}>
                {[
                  { icon: <Calendar size={15} color="var(--primary-light)" />, key: 'On-Duty Days',    val: docDays },
                  { icon: <Clock size={15} color="var(--primary-light)" />,    key: 'OP Clinic Hours', val: docHours },
                  { icon: <ActivitySquare size={15} color="var(--primary-light)" />, key: 'Ward Rounds', val: docRounds },
                  { icon: <MapPin size={15} color="var(--primary-light)" />,   key: 'Clinic Room',     val: `Sanjeevani Tower • ${docRoom}` },
                  { icon: <BuildingIcon />,                                     key: 'Department',      val: docDepartment },
                  { icon: <BookOpen size={15} color="var(--primary-light)" />, key: 'Qualification',   val: docQual }
                ].map((row, i) => (
                  <div key={i} style={S.rosterRow}>
                    <div style={S.rosterKey}>{row.icon}<span>{row.key}</span></div>
                    <span style={{ ...S.rosterVal, color: i === 2 ? 'var(--secondary)' : 'var(--text-main)' }}>{row.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialist Profile */}
            <div className="glass-card" style={{ margin: 0, padding: '28px', borderTop: '4px solid var(--secondary)' }}>
              <h3 style={S.cardTitle}><Stethoscope size={18} color="var(--secondary)" /> Specialist Profile</h3>
              <div style={S.rosterList}>
                {[
                  { icon: <Users size={15} color="var(--secondary)" />,     key: 'Full Name',       val: docName },
                  { icon: <Stethoscope size={15} color="var(--secondary)" />, key: 'Specialization', val: docSpec },
                  { icon: <Hash size={15} color="var(--secondary)" />,      key: 'Reg. No.',         val: docRegNo },
                  { icon: <Award size={15} color="var(--secondary)" />,     key: 'Experience',       val: docExp },
                  { icon: <Phone size={15} color="var(--secondary)" />,     key: 'Doctor Line',      val: docPhone },
                  { icon: <Mail size={15} color="var(--secondary)" />,      key: 'Clinical Email',   val: docEmail }
                ].map((row, i) => (
                  <div key={i} style={S.rosterRow}>
                    <div style={S.rosterKey}>{row.icon}<span>{row.key}</span></div>
                    <span style={{ ...S.rosterVal, fontSize: i === 5 ? '0.82rem' : '0.88rem' }}>{row.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Emergency Alert */}
          <div className="glass-card" style={S.alertBar}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldAlert size={24} color="#EF4444" />
              <div>
                <h4 style={{ color: '#EF4444', fontWeight: 800, fontSize: '0.95rem' }}>Active Emergency Desk</h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Cardiology triage teams on standby • Emergency paging: +91 98765 43210</p>
              </div>
            </div>
            <span style={S.pulseDot} />
          </div>
        </div>
      )}

      {/* ═══════════════ PATIENT APPOINTMENTS ═══════════════ */}
      {currentTab === 'appointments' && (
        <div className="glass-card">
          <h3 style={{ ...S.cardTitle, padding: '24px 28px 0' }}><Calendar size={18} color="var(--primary)" /> Today's Consultation Schedule</h3>
          <div className="custom-table-container" style={{ padding: '0 8px 16px' }}>
            <table className="custom-table">
              <thead><tr><th>Time</th><th>Patient ID</th><th>Patient Name</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {myAppointments.map(apt => (
                  <tr key={apt.id}>
                    <td style={{ fontWeight: 700, color: 'var(--primary-light)' }}>{apt.time}</td>
                    <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{apt.patientId}</td>
                    <td style={{ fontWeight: 700 }}>{apt.patientName}</td>
                    <td style={{ fontSize: '0.88rem' }}>{apt.reason}</td>
                    <td><span className={`badge ${apt.status === 'Confirmed' ? 'badge-success' : 'badge-warning'}`}>{apt.status}</span></td>
                    <td>
                      <button onClick={() => handleInitiatePrescription(apt.patientId)} className="btn btn-primary" style={{ padding: '7px 14px', fontSize: '0.78rem', gap: '5px' }}>
                        <ClipboardList size={13} /> Write Rx
                      </button>
                    </td>
                  </tr>
                ))}
                {myAppointments.length === 0 && <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>No consultations scheduled.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ═══════════════ PRESCRIPTIONS CONSOLE ═══════════════ */}
      {currentTab === 'prescriptions' && (
        <div>
          {!confirmedRx ? (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={S.cardTitle}><ClipboardList size={18} color="var(--primary)" /> Issue Digital Prescription</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
                Select patient • Add medications with dosage • Issue Rx
              </p>

              <form onSubmit={handleIssuePrescription} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Step 1 */}
                <div style={S.stepBox}>
                  <div style={S.stepNum}>1</div>
                  <div style={{ flex: 1 }}>
                    <label className="form-label" style={{ fontSize: '0.95rem' }}>Select Patient</label>
                    <select className="form-control" value={selectedPatientId} onChange={e => setSelectedPatientId(e.target.value)} required style={{ height: '48px', marginTop: '8px' }}>
                      <option value="">— Choose Patient from Registry —</option>
                      {patients.map(p => <option key={p.id} value={p.id}>{p.name} (UHID: {p.id} | Blood: {p.bloodType} | Age: {p.age})</option>)}
                    </select>
                    {selectedPatientId && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginTop: '10px', color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600 }}>
                        <CheckCircle size={14} /> Patient: <strong>{patients.find(p => p.id === selectedPatientId)?.name}</strong>
                      </div>
                    )}
                  </div>
                </div>

                {/* Diagnosis */}
                <div style={S.stepBox}>
                  <div style={{ ...S.stepNum, background: 'var(--secondary)' }}>2</div>
                  <div style={{ flex: 1 }}>
                    <label className="form-label" style={{ fontSize: '0.95rem' }}>Clinical Diagnosis / Notes</label>
                    <textarea className="form-control" rows={2} placeholder="e.g. Hypertension Grade II, routine follow-up..." value={diagnosisNote} onChange={e => setDiagnosisNote(e.target.value)} style={{ marginTop: '8px', resize: 'vertical' }} />
                  </div>
                </div>

                {/* Step 3: Add Medications */}
                <div style={S.stepBox}>
                  <div style={{ ...S.stepNum, background: 'var(--accent)' }}>3</div>
                  <div style={{ flex: 1 }}>
                    <label className="form-label" style={{ fontSize: '0.95rem' }}>Add Medications</label>
                    <div className="form-group" style={{ marginTop: '8px', marginBottom: '12px' }}>
                      <label className="form-label">Medicine Name</label>
                      <select className="form-control" value={selectedMedId} onChange={e => setSelectedMedId(e.target.value)} style={{ height: '46px' }}>
                        <option value="">— Select from Pharmacy Stock —</option>
                        {pharmacy.map(med => <option key={med.id} value={med.id}>{med.name} | {med.category} | Stock: {med.stock} {med.unit}</option>)}
                      </select>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Dosage</label>
                        <input type="text" className="form-control" placeholder="e.g. 500mg" value={medDosage} onChange={e => setMedDosage(e.target.value)} />
                      </div>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Frequency</label>
                        <select className="form-control" value={medFrequency} onChange={e => setMedFrequency(e.target.value)}>
                          <option>Once daily</option><option>Twice daily</option><option>Thrice daily</option>
                          <option>At bedtime</option><option>Every 6 hours</option><option>As needed (SOS)</option>
                          <option>Before meals</option><option>After meals</option>
                        </select>
                      </div>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Duration</label>
                        <input type="text" className="form-control" placeholder="e.g. 7 days" value={medDuration} onChange={e => setMedDuration(e.target.value)} />
                      </div>
                    </div>
                    <button type="button" onClick={handleAddMedication} className="btn btn-outline" style={{ width: '100%', gap: '7px' }}>
                      <Plus size={15} /> Add to Prescription
                    </button>
                  </div>
                </div>

                {/* Medication List */}
                {prescriptionItems.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                    <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Prescription List ({prescriptionItems.length} medication{prescriptionItems.length > 1 ? 's' : ''})
                    </p>
                    {prescriptionItems.map((item, idx) => (
                      <div key={idx} style={S.medItem}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                          <div style={S.medIcon}><Heart size={13} color="var(--primary)" /></div>
                          <div>
                            <p style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '2px' }}>{item.name}</p>
                            <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{item.category} • {item.dosage} • {item.frequency} • {item.duration}</p>
                          </div>
                        </div>
                        <button type="button" onClick={() => handleRemoveMedication(item.id)} style={S.removeBtn}><Trash2 size={14} /></button>
                      </div>
                    ))}
                  </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ padding: '16px', fontSize: '1rem', gap: '8px' }} disabled={!selectedPatientId || prescriptionItems.length === 0}>
                  <CheckCircle size={17} /> Finalize & Issue Rx Prescription
                </button>
              </form>
            </div>
          ) : (
            /* ══ PREMIUM HOSPITAL Rx LETTERHEAD ══ */
            <div id="rx-ticket" style={S.rxTicket}>

              {/* Hospital Letterhead */}
              <div style={S.rxLetterhead}>
                <div style={S.rxLogo}>
                  <div style={S.rxLogoIcon}>⚕</div>
                  <div>
                    <h2 style={S.rxHospitalName}>SANJEEVANI CARE HOSPITAL</h2>
                    <p style={S.rxHospitalTagline}>Accredited Multi-Specialty Tertiary Care Centre</p>
                  </div>
                </div>
                <div style={S.rxHeaderRight}>
                  <p style={S.rxHeaderAddr}>Sanjeevani Tower, Medical Campus</p>
                  <p style={S.rxHeaderAddr}>NH-66, Thiruvananthapuram – 695011, Kerala</p>
                  <p style={S.rxHeaderAddr}>📞 1800-SANJEE • ✉ care@sanjeevani.com</p>
                  <p style={{ ...S.rxHeaderAddr, color: 'var(--primary)', fontWeight: 700 }}>NABH Accredited • ISO 9001:2015</p>
                </div>
              </div>

              {/* Blue divider + Rx label */}
              <div style={S.rxBanner}>
                <span style={S.rxLabel}>℞ PRESCRIPTION</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.85)' }}>ID: {confirmedRx.rxId}</span>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.25)', color: '#fff', border: 'none', fontSize: '0.7rem' }}>ISSUED</span>
                </div>
              </div>

              {/* Doctor + Date Block */}
              <div style={S.rxDoctorRow}>
                <div style={S.rxDoctorBox}>
                  <p style={S.rxMeta}>PRESCRIBING PHYSICIAN</p>
                  <p style={S.rxDoctorName}>{confirmedRx.doctorName}</p>
                  <p style={S.rxDoctorSpec}>{confirmedRx.qualification} • {confirmedRx.specialty}</p>
                  <p style={S.rxDoctorSpec}>{confirmedRx.department}</p>
                  <p style={S.rxDoctorSpec}>Reg. No: {confirmedRx.registrationNo} • {confirmedRx.room}</p>
                </div>
                <div style={S.rxDateBox}>
                  <div style={S.rxDateCell}>
                    <p style={S.rxMeta}>DATE ISSUED</p>
                    <p style={S.rxDateVal}>{confirmedRx.date}</p>
                  </div>
                  <div style={S.rxDateCell}>
                    <p style={S.rxMeta}>TIME</p>
                    <p style={S.rxDateVal}>{confirmedRx.time}</p>
                  </div>
                </div>
              </div>

              {/* Patient Info */}
              <div style={S.rxPatientBlock}>
                <p style={{ ...S.rxMeta, marginBottom: '12px' }}>PATIENT DETAILS</p>
                <div style={S.rxPatientGrid}>
                  {[
                    { l: 'Patient Name',  v: confirmedRx.patientName },
                    { l: 'UHID',          v: confirmedRx.patientId },
                    { l: 'Blood Group',   v: confirmedRx.patientBlood || '—' },
                    { l: 'Age',           v: confirmedRx.patientAge ? `${confirmedRx.patientAge} yrs` : '—' }
                  ].map((f, i) => (
                    <div key={i} style={S.rxField}>
                      <span style={S.rxFieldLabel}>{f.l}</span>
                      <span style={S.rxFieldVal}>{f.v}</span>
                    </div>
                  ))}
                </div>
                {confirmedRx.diagnosis && (
                  <div style={{ marginTop: '12px', padding: '12px 16px', background: 'rgba(15, 76, 129, 0.04)', border: '1px solid var(--border)', borderRadius: '6px' }}>
                    <span style={{ ...S.rxFieldLabel }}>CLINICAL DIAGNOSIS / NOTES</span>
                    <p style={{ fontWeight: 600, marginTop: '4px', fontSize: '0.9rem' }}>{confirmedRx.diagnosis}</p>
                  </div>
                )}
              </div>

              {/* Medications Table */}
              <div>
                <p style={{ ...S.rxMeta, marginBottom: '12px' }}>PRESCRIBED MEDICATIONS</p>
                <table style={S.rxMedTable}>
                  <thead>
                    <tr style={S.rxMedThead}>
                      <th style={{ ...S.rxTh, width: '30px' }}>#</th>
                      <th style={S.rxTh}>Medicine Name</th>
                      <th style={S.rxTh}>Category</th>
                      <th style={S.rxTh}>Dosage</th>
                      <th style={S.rxTh}>Frequency</th>
                      <th style={S.rxTh}>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {confirmedRx.medications.map((med, idx) => (
                      <tr key={idx} style={idx % 2 === 0 ? {} : { background: 'rgba(15, 76, 129, 0.03)' }}>
                        <td style={{ ...S.rxTd, color: 'var(--text-muted)', textAlign: 'center' }}>{idx + 1}</td>
                        <td style={{ ...S.rxTd, fontWeight: 700 }}>{med.name}</td>
                        <td style={{ ...S.rxTd, color: 'var(--text-muted)', fontSize: '0.82rem' }}>{med.category}</td>
                        <td style={S.rxTd}>{med.dosage}</td>
                        <td style={S.rxTd}>{med.frequency}</td>
                        <td style={{ ...S.rxTd, color: 'var(--primary)', fontWeight: 700 }}>{med.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer: Signature + Disclaimer */}
              <div style={S.rxFooter}>
                <div style={S.rxDisclaimer}>
                  <p style={{ fontWeight: 700, fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '4px' }}>⚠ IMPORTANT ADVISORY</p>
                  <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    This prescription is valid for 30 days from the date of issue. Self-medication is dangerous — take medications exactly as prescribed. Keep medicines out of reach of children. If adverse reactions occur, contact the hospital immediately.
                  </p>
                </div>
                <div style={S.rxSignatureBox}>
                  <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Authorized by</p>
                  <p style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '1.25rem', color: 'var(--primary)', fontWeight: 700, margin: '4px 0 2px' }}>{confirmedRx.doctorName}</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{confirmedRx.qualification} • Reg: {confirmedRx.registrationNo}</p>
                  <div style={{ marginTop: '12px', paddingTop: '8px', borderTop: '2px solid var(--primary)' }}>
                    <p style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>Sanjeevani Care Medical Council • Verified Digital Prescription</p>
                  </div>
                </div>
              </div>

              {/* Hospital Footer Strip */}
              <div style={S.rxBottomStrip}>
                <span>Sanjeevani Care Hospital • NABH Accredited</span>
                <span>24/7 Helpline: 1800-SANJEE</span>
                <span>Valid 30 days from issue date</span>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '14px', marginTop: '16px' }}>
                <button onClick={() => { addNotification('Prescription Rx PDF saved.', 'info'); window.print(); }} className="btn btn-outline" style={{ flex: 1, gap: '7px' }}>
                  <Printer size={15} /> Print / Save Rx
                </button>
                <button onClick={() => setConfirmedRx(null)} className="btn btn-primary" style={{ flex: 1, gap: '7px' }}>
                  <RefreshCw size={15} /> New Prescription
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════ LAB REPORTS REVIEW ═══════════════ */}
      {currentTab === 'lab-results' && (
        <div className="glass-card">
          <h3 style={{ ...S.cardTitle, padding: '24px 28px 0' }}><FlaskConical size={18} color="var(--primary)" /> Lab Reports Awaiting Review</h3>
          <div className="custom-table-container" style={{ padding: '0 8px 16px' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Report ID</th>
                  <th>Patient</th>
                  <th>Test</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Findings Summary</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {myLabReports.map(rep => (
                  <tr key={rep.id}>
                    <td style={{ fontWeight: 700, color: 'var(--primary-light)' }}>{rep.id}</td>
                    <td style={{ fontWeight: 700 }}>{rep.patientName}</td>
                    <td style={{ fontWeight: 600 }}>{rep.testName}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{rep.date}</td>
                    <td>
                      <span className={`badge ${rep.status === 'Completed' ? 'badge-success' : rep.status === 'Reviewed' ? 'badge-info' : 'badge-warning'}`}>
                        {rep.status}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: '200px' }}>{rep.resultSummary}</td>
                    <td>
                      {rep.status === 'Reviewed' ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--accent)', fontSize: '0.82rem', fontWeight: 600 }}>
                          <CheckCircle size={14} /> Reviewed
                          {rep.reviewedAt && <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({rep.reviewedAt})</span>}
                        </div>
                      ) : (
                        <button
                          onClick={() => updateLabReportStatus(rep.id, 'Reviewed')}
                          className="btn btn-primary"
                          style={{ padding: '7px 14px', fontSize: '0.78rem', gap: '5px' }}
                        >
                          <Eye size={13} /> Mark Reviewed
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {myLabReports.length === 0 && (
                  <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>No lab reports found for your account.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── tiny icon helper ── */
const BuildingIcon = () => <Building2 size={15} color="var(--primary-light)" />;

/* ══ Styles ══ */
const S = {
  cardTitle: { fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' },
  statCard:  { margin: 0, padding: '24px 16px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' },
  statNum:   { fontFamily: 'var(--font-header)', fontSize: '2.1rem', fontWeight: 800, lineHeight: 1 },
  statLabel: { fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' },
  rosterList: { display: 'flex', flexDirection: 'column' },
  rosterRow:  { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '13px 0', borderBottom: '1px solid var(--border)', gap: '12px' },
  rosterKey:  { display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.86rem', color: 'var(--text-muted)', minWidth: '150px' },
  rosterVal:  { fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-main)', textAlign: 'right', lineHeight: '1.4' },
  alertBar:   { margin: 0, padding: '16px 22px', background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  pulseDot:   { width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#EF4444', boxShadow: '0 0 12px #EF4444', flexShrink: 0 },
  stepBox:    { display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '22px', background: 'rgba(15,76,129,0.02)', border: '1px solid var(--border)', borderRadius: '10px' },
  stepNum:    { width: '30px', height: '30px', borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.82rem', flexShrink: 0, marginTop: '2px' },
  medItem:    { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--background)', border: '1px solid var(--border)', borderLeft: '4px solid var(--primary-light)', borderRadius: '8px' },
  medIcon:    { width: '30px', height: '30px', borderRadius: '8px', background: 'rgba(15,76,129,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  removeBtn:  { background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '6px', borderRadius: '6px', display: 'flex', alignItems: 'center' },

  // ── Rx Ticket ──
  rxTicket:        { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' },
  rxLetterhead:    { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '28px 32px 20px', borderBottom: '2px solid var(--border)' },
  rxLogo:          { display: 'flex', alignItems: 'center', gap: '14px' },
  rxLogoIcon:      { width: '52px', height: '52px', borderRadius: '12px', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 },
  rxHospitalName:  { fontSize: '1.1rem', fontWeight: 900, color: 'var(--primary)', letterSpacing: '0.03em', marginBottom: '3px' },
  rxHospitalTagline:{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.03em' },
  rxHeaderRight:   { textAlign: 'right' },
  rxHeaderAddr:    { fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: '1.7' },
  rxBanner:        { background: 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)', padding: '12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  rxLabel:         { color: '#fff', fontWeight: 900, fontSize: '1rem', letterSpacing: '0.08em' },
  rxDoctorRow:     { display: 'flex', gap: '0', borderBottom: '1px solid var(--border)' },
  rxDoctorBox:     { flex: 1, padding: '20px 32px', borderRight: '1px dashed var(--border)' },
  rxDateBox:       { display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '20px 32px', gap: '12px' },
  rxDateCell:      {},
  rxMeta:          { fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '3px' },
  rxDoctorName:    { fontSize: '1.05rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '3px' },
  rxDoctorSpec:    { fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.6' },
  rxDateVal:       { fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-main)' },
  rxPatientBlock:  { padding: '20px 32px', borderBottom: '1px solid var(--border)', background: 'rgba(15,76,129,0.015)' },
  rxPatientGrid:   { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' },
  rxField:         { display: 'flex', flexDirection: 'column', gap: '3px' },
  rxFieldLabel:    { fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' },
  rxFieldVal:      { fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' },
  rxMedTable:      { width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', margin: '0 32px 0 32px', width: 'calc(100% - 64px)' },
  rxMedThead:      { background: 'var(--primary)' },
  rxTh:            { padding: '10px 14px', color: '#fff', fontWeight: 700, fontSize: '0.72rem', textAlign: 'left', letterSpacing: '0.03em' },
  rxTd:            { padding: '11px 14px', borderBottom: '1px solid var(--border)', color: 'var(--text-main)', verticalAlign: 'top' },
  rxFooter:        { display: 'flex', gap: '24px', padding: '20px 32px', borderTop: '1px solid var(--border)', alignItems: 'flex-end' },
  rxDisclaimer:    { flex: 1, padding: '12px', background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.1)', borderRadius: '8px' },
  rxSignatureBox:  { textAlign: 'right', minWidth: '240px' },
  rxBottomStrip:   { background: 'var(--primary)', color: 'rgba(255,255,255,0.85)', padding: '8px 32px', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', fontWeight: 600 }
};
