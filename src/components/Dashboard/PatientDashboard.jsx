import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { QrCode, CalendarPlus, FileText, CreditCard, Check, Pill, Shield, Printer, RefreshCw, Users, Clock, History, MapPin, Phone, Mail, FileCheck } from 'lucide-react';

export default function PatientDashboard({ currentTab }) {
  const { 
    user, 
    doctors, 
    appointments, 
    prescriptions, 
    billing, 
    labReports, 
    patients,
    bookAppointment, 
    updateInvoiceStatus,
    addNotification 
  } = useContext(AppContext);

  // Booking details states
  const [bookDocId, setBookDocId] = useState('');
  const [bookDate, setBookDate] = useState('');
  const [bookTime, setBookTime] = useState('09:00 AM');
  const [bookReason, setBookReason] = useState('');

  // Confirmed booking ticket receipt state
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Payment simulated modal states
  const [activeInvoice, setActiveInvoice] = useState(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');

  // Build patient profile using the logged-in user object as source of truth.
  // Fall back to matched patient record only for extra fields (age, address, phone).
  const matchedRecord = patients.find(p => p.id === user.id);
  const patientDetails = {
    name:      user.name        || matchedRecord?.name     || '—',
    id:        user.id          || matchedRecord?.id        || '—',
    bloodType: user.bloodType   || matchedRecord?.bloodType || '—',
    qrCode:    user.qrCode      || matchedRecord?.qrCode    || `SANJEEVANI-${user.id}`,
    age:       user.age         || matchedRecord?.age       || '—',
    gender:    user.gender      || matchedRecord?.gender    || '—',
    phone:     user.phone       || matchedRecord?.phone     || '—',
    email:     user.email       || matchedRecord?.email     || '—',
    address:   user.address     || matchedRecord?.address   || '—',
  };


  // Find info pertaining strictly to this logged-in Patient
  const myAppointments = appointments.filter(apt => apt.patientId === user.id);
  const myPrescriptions = prescriptions.filter(rx => rx.patientId === user.id);
  const myBilling = billing.filter(inv => inv.patientId === user.id);
  const myReports = labReports.filter(rep => rep.patientId === user.id);

  // Split appointments into Upcoming and Past logs
  const upcomingAppts = myAppointments.filter(apt => apt.status !== 'Completed');
  const pastAppts = myAppointments.filter(apt => apt.status === 'Completed');

  // Helper: Subtract 15 minutes for arrival reporting time
  const getArrivalTime = (timeSlot) => {
    try {
      const [time, modifier] = timeSlot.split(' ');
      let [hours, minutes] = time.split(':').map(Number);
      
      minutes -= 15;
      if (minutes < 0) {
        minutes += 60;
        hours -= 1;
        if (hours <= 0) {
          hours = 12;
        }
      }
      
      const pad = (num) => String(num).padStart(2, '0');
      return `${pad(hours)}:${pad(minutes)} ${modifier}`;
    } catch (e) {
      return timeSlot;
    }
  };

  const handleSelfBook = (e) => {
    e.preventDefault();
    if (!bookDocId || !bookDate || !bookReason) return;
    
    const doctor = doctors.find(d => d.id === bookDocId);
    if (!doctor) return;

    // Generate Token and Ticket Numbers
    const tokenNo = Math.floor(10 + Math.random() * 89);
    const ticketNo = `SANJEEVANI-OP-${Math.floor(10000 + Math.random() * 89999)}`;
    const arrivalTime = getArrivalTime(bookTime);

    bookAppointment({
      patientId: user.id,
      patientName: user.name,
      doctorId: bookDocId,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: bookDate,
      time: bookTime,
      reason: bookReason
    });

    // Populate active confirmed ticket
    setConfirmedBooking({
      tokenNo: `#${String(tokenNo).padStart(2, '0')}`,
      ticketNo,
      patientName: user.name,
      patientId: user.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      room: doctor.room,
      date: bookDate,
      time: bookTime,
      arrivalTime,
      reason: bookReason
    });

    // Reset Form fields
    setBookDocId('');
    setBookDate('');
    setBookReason('');
    addNotification('Appointment booked successfully! OP Ticket generated.', 'success');
  };

  const triggerPaymentModal = (invoice) => {
    setActiveInvoice(invoice);
  };

  const processSimulatedPayment = (e) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCVV) return;

    updateInvoiceStatus(activeInvoice.id, 'Paid');
    setActiveInvoice(null);
    setCardNumber('');
    setCardExpiry('');
    setCardCVV('');
    addNotification(`Payment of ₹${activeInvoice.amount} processed successfully!`, 'success');
  };

  return (
    <div className="animate-fade-in">
      {/* HEADER BANNER */}
      <div className="graphic-header" style={{ borderLeft: '6px solid var(--secondary)' }}>
        <div className="graphic-header-overlay" />
        <div className="graphic-header-content">
          <h1>Welcome, {user.name}</h1>
          <p>Patient Health Portal • Complete Medical Chart</p>
        </div>
      </div>

      {/* VIEW: PATIENT HEALTH PROFILE (COMPLETELY REDESIGNED) */}
      {currentTab === 'portal' && (
        <div className="tab-content" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Section 1: Demographics Card Grid */}
          <div className="glass-card" style={{ margin: 0, padding: '32px', borderLeft: '4px solid var(--primary)' }}>
            <h3 style={{ ...styles.cardTitle, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <Users size={20} color="var(--primary)" /> Personal Health Demographics
            </h3>
            
            <div style={styles.profileMainLayout}>
              {/* Profile Details List */}
              <div style={styles.profileDetailsGrid}>
                <div style={styles.profileCell}>
                  <span style={styles.profileLabel}>Full Name</span>
                  <span style={styles.profileValue}>{patientDetails.name}</span>
                </div>
                <div style={styles.profileCell}>
                  <span style={styles.profileLabel}>Unique UHID</span>
                  <span style={styles.profileValue}>{patientDetails.id}</span>
                </div>
                <div style={styles.profileCell}>
                  <span style={styles.profileLabel}>Age & Gender</span>
                  <span style={styles.profileValue}>{patientDetails.age} Yrs / {patientDetails.gender}</span>
                </div>
                <div style={styles.profileCell}>
                  <span style={styles.profileLabel}>Blood Group</span>
                  <span className="badge badge-info" style={{ alignSelf: 'flex-start', marginTop: '4px' }}>
                    {patientDetails.bloodType}
                  </span>
                </div>
                <div style={styles.profileCell}>
                  <span style={styles.profileLabel}>Registered Mobile</span>
                  <span style={styles.profileValue}>{patientDetails.phone}</span>
                </div>
                <div style={styles.profileCell}>
                  <span style={styles.profileLabel}>Email Address</span>
                  <span style={styles.profileValue}>{patientDetails.email}</span>
                </div>
                <div style={{ ...styles.profileCell, gridColumn: 'span 2' }}>
                  <span style={styles.profileLabel}>Residential Address</span>
                  <span style={styles.profileValue}>{patientDetails.address}</span>
                </div>
              </div>

              {/* Sidebar Mini Scanner Checkpass */}
              <div style={styles.miniCheckPassCard}>
                <span style={styles.checkPassTitle}>DIGITAL CHECK-IN PASS</span>
                <div style={styles.miniQRFrame}>
                  <svg width="80" height="80" viewBox="0 0 100 100" style={{ fill: 'var(--text-main)' }}>
                    <rect x="0" y="0" width="22" height="22" />
                    <rect x="4" y="4" width="14" height="14" fill="#ffffff" />
                    <rect x="6" y="6" width="10" height="10" />
                    <rect x="78" y="0" width="22" height="22" />
                    <rect x="82" y="4" width="14" height="14" fill="#ffffff" />
                    <rect x="84" y="6" width="10" height="10" />
                    <rect x="0" y="78" width="22" height="22" />
                    <rect x="4" y="82" width="14" height="14" fill="#ffffff" />
                    <rect x="6" y="84" width="10" height="10" />
                    <rect x="35" y="35" width="30" height="30" opacity="0.8" />
                  </svg>
                </div>
                <span style={styles.checkPassCode}>{patientDetails.qrCode}</span>
              </div>
            </div>
          </div>

          {/* Section 2: Side-By-Side Timeline Columns */}
          <div className="grid-2" style={{ gap: '32px' }}>
            {/* Left: Upcoming Consultations */}
            <div className="glass-card" style={{ margin: 0, padding: '32px' }}>
              <h3 style={{ ...styles.cardTitle, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                <Clock size={20} color="var(--secondary)" /> Upcoming Appointments
              </h3>
              
              <div style={styles.timelineContainer}>
                {upcomingAppts.map((apt) => (
                  <div key={apt.id} style={styles.timelineItem} className="glass-card animate-slide-up">
                    <div style={styles.timelineHeader}>
                      <span style={styles.timelineDate}>{apt.date} • {apt.time}</span>
                      <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>{apt.status}</span>
                    </div>
                    <h4 style={styles.timelineTitle}>{apt.doctorName}</h4>
                    <p style={styles.timelineSubtitle}>{apt.specialty} Specialist</p>
                    <p style={styles.timelineReason}>Reason: <strong>{apt.reason}</strong></p>
                  </div>
                ))}
                {upcomingAppts.length === 0 && (
                  <div style={styles.emptyTimeline}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                      No future consultations scheduled.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Past Consultations History */}
            <div className="glass-card" style={{ margin: 0, padding: '32px' }}>
              <h3 style={{ ...styles.cardTitle, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                <History size={20} color="var(--accent)" /> Past Medical History
              </h3>
              
              <div style={styles.timelineContainer}>
                {pastAppts.map((apt) => (
                  <div key={apt.id} style={styles.timelineItemPast} className="glass-card animate-slide-up">
                    <div style={styles.timelineHeader}>
                      <span style={styles.timelineDatePast}>{apt.date} • {apt.time}</span>
                      <span className="badge badge-success" style={{ background: 'rgba(16, 185, 129, 0.08)', color: '#10B981', fontSize: '0.65rem' }}>
                        Completed
                      </span>
                    </div>
                    <h4 style={styles.timelineTitle}>{apt.doctorName}</h4>
                    <p style={styles.timelineSubtitle}>{apt.specialty} Specialist</p>
                    <p style={styles.timelineReasonPast}>Diagnosis Note: <em>{apt.reason}</em></p>
                  </div>
                ))}
                {pastAppts.length === 0 && (
                  <div style={styles.emptyTimeline}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                      No past diagnostic consultations found.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* VIEW: BOOK APPOINTMENT (UX RESTRUCTURED WITH LIVE OP TICKET CONFIRMATION) */}
      {currentTab === 'booking' && (
        <div className="tab-content" style={{ maxWidth: '700px', margin: '0 auto' }}>
          {!confirmedBooking ? (
            <div className="glass-card">
              <h3 style={{ ...styles.cardTitle, color: 'var(--primary-light)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CalendarPlus size={22} /> Request Consultation Appointment
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '30px' }}>
                Book a clinical slot. Your appointment is automatically confirmed in the care roster.
              </p>

              <form onSubmit={handleSelfBook} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Step 1 Card */}
                <div className={`step-card ${bookDocId ? 'active' : ''}`}>
                  <label className="form-label" style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={styles.stepNum}>1</span> Choose a Specialist
                  </label>
                  <select
                    className="form-control"
                    value={bookDocId}
                    onChange={(e) => setBookDocId(e.target.value)}
                    style={{ height: '48px', padding: '10px' }}
                    required
                  >
                    <option value="">-- Choose Doctor --</option>
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.specialty} • Clinic {d.room})</option>
                    ))}
                  </select>
                </div>

                {/* Step 2 Card */}
                <div className={`step-card ${(bookDate) ? 'active' : ''}`}>
                  <label className="form-label" style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <span style={styles.stepNum}>2</span> Select Date & Preferred Time
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Appointment Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={bookDate}
                        onChange={(e) => setBookDate(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Time Window</label>
                      <select
                        className="form-control"
                        value={bookTime}
                        onChange={(e) => setBookTime(e.target.value)}
                        style={{ height: '48px', padding: '10px' }}
                      >
                        <option>09:00 AM</option>
                        <option>10:00 AM</option>
                        <option>11:00 AM</option>
                        <option>01:00 PM</option>
                        <option>02:00 PM</option>
                        <option>03:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Step 3 Card */}
                <div className={`step-card ${bookReason ? 'active' : ''}`}>
                  <label className="form-label" style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={styles.stepNum}>3</span> Reason for Appointment
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Mention primary symptoms (fever, body pain, health checkup etc.)"
                    value={bookReason}
                    onChange={(e) => setBookReason(e.target.value)}
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ padding: '16px', fontSize: '1.05rem', marginTop: '10px' }}
                >
                  Book Specialist Slot
                </button>
              </form>
            </div>
          ) : (
            /* HIGH-FIDELITY OUTPATIENT (OP) TICKET CONFIRMATION RECEIPT SCREEN */
            <div className="glass-card animate-slide-up" style={styles.opTicketCard}>
              <div style={styles.opTicketBorderAccent} />
              
              <div style={styles.opTicketHeader}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', fontWeight: 800 }}>SANJEEVANI CARE HOSPITAL</h2>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.04em' }}>
                    OUTPATIENT (OP) RESERVATION TICKET
                  </span>
                </div>
                <span className="badge badge-success" style={{ gap: '4px' }}>
                  <Check size={12} /> CONFIRMED
                </span>
              </div>

              <div style={styles.opTicketBody}>
                {/* Large Token Badge Highlight */}
                <div style={styles.opTokenSection}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                    Consultation Token
                  </span>
                  <h1 style={styles.opTokenNumber}>{confirmedBooking.tokenNo}</h1>
                  <span style={{ fontSize: '0.78rem', color: 'var(--primary-light)', fontWeight: 700 }}>
                    {confirmedBooking.ticketNo}
                  </span>
                </div>

                {/* Grid Details */}
                <div style={styles.opGrid}>
                  <div style={styles.opGridCell}>
                    <span style={styles.opLabel}>Patient Name</span>
                    <span style={styles.opValue}>{confirmedBooking.patientName}</span>
                  </div>
                  <div style={styles.opGridCell}>
                    <span style={styles.opLabel}>Patient UHID</span>
                    <span style={styles.opValue}>{confirmedBooking.patientId}</span>
                  </div>
                  <div style={styles.opGridCell}>
                    <span style={styles.opLabel}>Consulting Doctor</span>
                    <span style={styles.opValue}>{confirmedBooking.doctorName}</span>
                  </div>
                  <div style={styles.opGridCell}>
                    <span style={styles.opLabel}>Department Specialty</span>
                    <span style={styles.opValue}>{confirmedBooking.specialty}</span>
                  </div>
                  <div style={styles.opGridCell}>
                    <span style={styles.opLabel}>Reporting Clinic Room</span>
                    <span style={styles.opValue}>Sanjeevani Tower - {confirmedBooking.room}</span>
                  </div>
                  <div style={styles.opGridCell}>
                    <span style={styles.opLabel}>Consultation Date</span>
                    <span style={styles.opValue}>{confirmedBooking.date}</span>
                  </div>
                  <div style={styles.opGridCell}>
                    <span style={styles.opLabel}>Scheduled Slot</span>
                    <span style={styles.opValue}>{confirmedBooking.time}</span>
                  </div>
                  <div style={styles.opGridCell} style={{ borderLeft: '3px solid var(--warning)', paddingLeft: '8px' }}>
                    <span style={{ ...styles.opLabel, color: 'var(--warning)', fontWeight: 700 }}>Expected Arrival Time</span>
                    <span style={{ ...styles.opValue, color: 'var(--text-main)', fontSize: '0.98rem' }}>
                      {confirmedBooking.arrivalTime} <em style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)' }}>(Report 15m prior)</em>
                    </span>
                  </div>
                  <div style={{ ...styles.opGridCell, gridColumn: 'span 2' }}>
                    <span style={styles.opLabel}>Chief Complaint / Symptoms</span>
                    <span style={styles.opValue}>{confirmedBooking.reason}</span>
                  </div>
                </div>

                <div style={styles.divider} />

                {/* SVG OP Scanner Barcode & QR code */}
                <div style={styles.opScannerSection}>
                  <div style={styles.opQRWrapper}>
                    <svg width="80" height="80" viewBox="0 0 100 100" style={{ fill: 'var(--text-main)' }}>
                      <rect x="0" y="0" width="20" height="20" />
                      <rect x="4" y="4" width="12" height="12" fill="#ffffff" />
                      <rect x="6" y="6" width="8" height="8" />
                      <rect x="80" y="0" width="20" height="20" />
                      <rect x="84" y="4" width="12" height="12" fill="#ffffff" />
                      <rect x="86" y="6" width="8" height="8" />
                      <rect x="0" y="80" width="20" height="20" />
                      <rect x="4" y="84" width="12" height="12" fill="#ffffff" />
                      <rect x="6" y="86" width="8" height="8" />
                      <rect x="30" y="30" width="40" height="40" opacity="0.8" />
                    </svg>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, marginTop: '6px' }}>
                      OP SCAN TICKET
                    </span>
                  </div>
                  
                  {/* Scanner Barcode illustration */}
                  <div style={styles.opBarcodeWrapper}>
                    <svg width="180" height="40" viewBox="0 0 100 30" style={{ opacity: 0.85 }}>
                      <rect x="2" y="5" width="2" height="20" fill="var(--text-main)" />
                      <rect x="6" y="5" width="1" height="20" fill="var(--text-main)" />
                      <rect x="9" y="5" width="3" height="20" fill="var(--text-main)" />
                      <rect x="14" y="5" width="1" height="20" fill="var(--text-main)" />
                      <rect x="17" y="5" width="4" height="20" fill="var(--text-main)" />
                      <rect x="23" y="5" width="2" height="20" fill="var(--text-main)" />
                      <rect x="27" y="5" width="1" height="20" fill="var(--text-main)" />
                      <rect x="30" y="5" width="3" height="20" fill="var(--text-main)" />
                      <rect x="35" y="5" width="2" height="20" fill="var(--text-main)" />
                      <rect x="39" y="5" width="4" height="20" fill="var(--text-main)" />
                      <rect x="45" y="5" width="1" height="20" fill="var(--text-main)" />
                      <rect x="48" y="5" width="3" height="20" fill="var(--text-main)" />
                      <rect x="53" y="5" width="2" height="20" fill="var(--text-main)" />
                      <rect x="57" y="5" width="1" height="20" fill="var(--text-main)" />
                      <rect x="60" y="5" width="4" height="20" fill="var(--text-main)" />
                      <rect x="66" y="5" width="2" height="20" fill="var(--text-main)" />
                      <rect x="70" y="5" width="3" height="20" fill="var(--text-main)" />
                      <rect x="75" y="5" width="1" height="20" fill="var(--text-main)" />
                      <rect x="78" y="5" width="4" height="20" fill="var(--text-main)" />
                      <rect x="84" y="5" width="2" height="20" fill="var(--text-main)" />
                      <rect x="88" y="5" width="3" height="20" fill="var(--text-main)" />
                      <rect x="93" y="5" width="1" height="20" fill="var(--text-main)" />
                      <rect x="96" y="5" width="2" height="20" fill="var(--text-main)" />
                    </svg>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'monospace', marginTop: '4px' }}>
                      {confirmedBooking.ticketNo}
                    </span>
                  </div>
                </div>
              </div>

              <div style={styles.opTicketFooter}>
                <button 
                  onClick={() => {
                    addNotification('Receipt saved to health records.', 'info');
                    alert('OP Ticket PDF downloaded successfully!');
                  }}
                  className="btn btn-outline" 
                  style={{ flex: 1, gap: '6px' }}
                >
                  <Printer size={16} /> Print Receipt
                </button>
                
                <button 
                  onClick={() => setConfirmedBooking(null)}
                  className="btn btn-primary" 
                  style={{ flex: 1, gap: '6px' }}
                >
                  <RefreshCw size={16} /> Book Another Appointment
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW: PRESCRIPTIONS LIST */}
      {currentTab === 'prescriptions' && (
        <div className="glass-card tab-content">
          <h3 style={styles.cardTitle}>My Digital Rx & Medications</h3>
          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Prescription ID</th>
                  <th>Physician Doctor</th>
                  <th>Date Prescribed</th>
                  <th>Medication Details</th>
                </tr>
              </thead>
              <tbody>
                {myPrescriptions.map((rx) => (
                  <tr key={rx.id}>
                    <td style={{ fontWeight: 600 }}>{rx.id}</td>
                    <td style={{ fontWeight: 700 }}>{rx.doctorName}</td>
                    <td>{rx.date}</td>
                    <td>
                      {rx.medications.map((med, idx) => (
                        <div key={idx} style={{ marginBottom: '6px' }}>
                          <span style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.92rem' }}>
                            <Pill size={14} color="var(--primary)" /> {med.name}
                          </span>
                          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: '20px' }}>
                            Dosage: {med.dosage} • Frequency: {med.frequency} • Length: {med.duration}
                          </span>
                        </div>
                      ))}
                    </td>
                  </tr>
                ))}
                {myPrescriptions.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      No active prescriptions on file.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW: LAB REPORTS LIST */}
      {currentTab === 'lab-results' && (
        <div className="glass-card tab-content">
          <h3 style={styles.cardTitle}>My Diagnostic Lab Results</h3>
          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Report ID</th>
                  <th>Test Name</th>
                  <th>Consultant Doctor</th>
                  <th>Date Filed</th>
                  <th>Status</th>
                  <th>Observation Summary</th>
                </tr>
              </thead>
              <tbody>
                {myReports.map((rep) => (
                  <tr key={rep.id}>
                    <td style={{ fontWeight: 600 }}>{rep.id}</td>
                    <td style={{ fontWeight: 700 }}>{rep.testName}</td>
                    <td>{rep.doctorName}</td>
                    <td>{rep.date}</td>
                    <td>
                      <span className={`badge ${rep.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                        {rep.status}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{rep.resultSummary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW: INVOICES & PAYMENTS SIMULATION */}
      {currentTab === 'billing' && (
        <div className="glass-card tab-content">
          <h3 style={styles.cardTitle}>My Financial Ledger</h3>
          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Treatment Details</th>
                  <th>Date Issued</th>
                  <th>Billed Cost</th>
                  <th>Receipt Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {myBilling.map((inv) => (
                  <tr key={inv.id}>
                    <td style={{ fontWeight: 600 }}>{inv.id}</td>
                    <td style={{ fontSize: '0.88rem' }}>{inv.description}</td>
                    <td>{inv.date}</td>
                    <td style={{ fontWeight: 700 }}>₹{inv.amount.toFixed(2)}</td>
                    <td>
                      <span className={`badge ${inv.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td>
                      {inv.status === 'Unpaid' ? (
                        <button
                          onClick={() => triggerPaymentModal(inv)}
                          className="btn btn-primary"
                          style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                        >
                          Settle Bill
                        </button>
                      ) : (
                        <span className="badge badge-success" style={{ gap: '4px' }}>
                          <Check size={12} /> Paid
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PAYMENT SIMULATOR MODAL (IN RUPEES ₹) */}
      {activeInvoice && (
        <div style={styles.modalBackdrop}>
          <div className="glass-card animate-slide-up" style={styles.modalCard}>
            <h3 style={{ ...styles.cardTitle, color: 'var(--primary-light)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CreditCard size={20} /> Secure Checkout Gate
            </h3>
            
            <div style={styles.invoiceDetailsBox}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>INVOICE REF: {activeInvoice.id}</span>
              <h4 style={{ margin: '4px 0', fontSize: '0.98rem' }}>{activeInvoice.description}</h4>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '8px' }}>
                ₹{activeInvoice.amount.toFixed(2)}
              </h2>
            </div>

            <form onSubmit={processSimulatedPayment} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
              <div className="form-group">
                <label className="form-label">Credit Card Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="4000 1234 5678 9010"
                  maxLength="19"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Expiry (MM/YY)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="12/29"
                    maxLength="5"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">CVV</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="***"
                    maxLength="3"
                    value={cardCVV}
                    onChange={(e) => setCardCVV(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '6px', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                <Shield size={14} color="var(--accent)" />
                <span>Simulated secure sandbox checkout</span>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setActiveInvoice(null)}
                  className="btn btn-outline"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flex: 2 }}
                >
                  Pay ₹{activeInvoice.amount}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  cardTitle: {
    fontSize: '1.2rem',
    fontWeight: 700,
    color: 'var(--text-main)',
    marginBottom: '20px'
  },
  qrContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px',
    margin: 0
  },
  qrCardGraphic: {
    width: '100%',
    maxWidth: '380px',
    background: 'linear-gradient(135deg, var(--primary), #0F3D66)',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: 'var(--shadow-lg)',
    color: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  qrCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  qrCardPill: {
    fontSize: '0.7rem',
    fontWeight: 800,
    letterSpacing: '0.1em',
    padding: '4px 10px',
    background: 'var(--secondary)',
    borderRadius: '8px'
  },
  qrCardMain: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center'
  },
  qrFrame: {
    background: '#ffffff',
    padding: '10px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  qrBio: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  qrBioText: {
    fontSize: '0.8rem',
    opacity: 0.85
  },
  qrFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.78rem',
    opacity: 0.7,
    borderTop: '1px solid rgba(255, 255, 255, 0.15)',
    paddingTop: '16px'
  },
  miniList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    marginTop: '10px'
  },
  miniItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '12px',
    borderBottom: '1px solid var(--border)'
  },
  stepNum: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: 'var(--secondary)',
    color: '#ffffff',
    fontSize: '0.8rem',
    fontWeight: 700
  },
  modalBackdrop: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999
  },
  modalCard: {
    width: '100%',
    maxWidth: '440px',
    padding: '32px',
    margin: '0 20px'
  },
  invoiceDetailsBox: {
    padding: '18px',
    borderRadius: '12px',
    background: 'rgba(15, 76, 129, 0.05)',
    border: '1px solid var(--border)',
    marginBottom: '16px'
  },
  
  // OP TICKET DESIGN
  opTicketCard: {
    border: '1px dashed var(--border)',
    padding: '36px',
    margin: 0,
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  opTicketBorderAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '6px',
    background: 'linear-gradient(to bottom, var(--primary), var(--secondary))'
  },
  opTicketHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottom: '2px solid var(--border)',
    paddingBottom: '16px'
  },
  opTicketBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  opTokenSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(20, 184, 166, 0.05)',
    border: '1px solid rgba(20, 184, 166, 0.15)',
    borderRadius: 'var(--radius-sm)',
    padding: '20px',
    textAlign: 'center'
  },
  opTokenNumber: {
    fontFamily: 'var(--font-header)',
    fontSize: '3.2rem',
    fontWeight: 800,
    color: 'var(--secondary)',
    lineHeight: '1.1',
    margin: '4px 0'
  },
  opGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '18px'
  },
  opGridCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  opLabel: {
    fontSize: '0.78rem',
    fontWeight: 700,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.04em'
  },
  opValue: {
    fontSize: '0.92rem',
    fontWeight: 700,
    color: 'var(--text-main)'
  },
  opScannerSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'var(--background)',
    border: '1px solid var(--border)',
    padding: '16px 24px',
    borderRadius: 'var(--radius-sm)'
  },
  opQRWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  opBarcodeWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  opTicketFooter: {
    display: 'flex',
    gap: '16px',
    marginTop: '12px'
  },

  // HEALTH PROFILE REDESIGN STYLES
  profileMainLayout: {
    display: 'flex',
    gap: '32px',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  profileDetailsGrid: {
    flex: 1,
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
    minWidth: '285px'
  },
  profileCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  profileLabel: {
    fontSize: '0.78rem',
    fontWeight: 700,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.04em'
  },
  profileValue: {
    fontSize: '0.98rem',
    fontWeight: 700,
    color: 'var(--text-main)'
  },
  miniCheckPassCard: {
    width: '180px',
    background: 'var(--background)',
    border: '1px dashed var(--border)',
    borderRadius: 'var(--radius-sm)',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    boxShadow: 'var(--shadow-sm)'
  },
  checkPassTitle: {
    fontSize: '0.65rem',
    fontWeight: 800,
    color: 'var(--text-muted)',
    letterSpacing: '0.06em',
    textAlign: 'center'
  },
  miniQRFrame: {
    background: '#ffffff',
    padding: '6px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(0,0,0,0.04)'
  },
  checkPassCode: {
    fontSize: '0.72rem',
    fontFamily: 'monospace',
    fontWeight: 700,
    color: 'var(--text-muted)'
  },
  timelineContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  timelineItem: {
    margin: 0,
    padding: '20px',
    borderLeft: '4px solid var(--secondary)',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  timelineItemPast: {
    margin: 0,
    padding: '20px',
    borderLeft: '4px solid var(--accent)',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  timelineHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  timelineDate: {
    fontSize: '0.78rem',
    fontWeight: 700,
    color: 'var(--secondary)'
  },
  timelineDatePast: {
    fontSize: '0.78rem',
    fontWeight: 700,
    color: 'var(--accent)'
  },
  timelineTitle: {
    fontSize: '1rem',
    fontWeight: 800,
    color: 'var(--text-main)'
  },
  timelineSubtitle: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    fontWeight: 600
  },
  timelineReason: {
    fontSize: '0.82rem',
    color: 'var(--text-main)',
    borderTop: '1px solid var(--border)',
    paddingTop: '8px',
    marginTop: '4px'
  },
  timelineReasonPast: {
    fontSize: '0.82rem',
    color: 'var(--text-muted)',
    fontStyle: 'italic',
    borderTop: '1px solid var(--border)',
    paddingTop: '8px',
    marginTop: '4px'
  },
  emptyTimeline: {
    padding: '24px 0',
    textAlign: 'center'
  }
};
