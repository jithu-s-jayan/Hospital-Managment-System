import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Heart, Activity, ShieldCheck, Stethoscope, ArrowRight, Bed, Users, Calendar, Award, Phone, Mail, MapPin, CheckCircle, Info, Stethoscope as DoctorIcon } from 'lucide-react';

export default function LandingPage({ onNavigate }) {
  const { beds, doctors } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('clinical');

  // Compute live available beds
  const availableBeds = beds.filter(b => b.status === 'Available').length;
  const totalBeds = beds.length;
  const icuBeds = beds.filter(b => b.category === 'ICU' && b.status === 'Available').length;
  const erBeds = beds.filter(b => b.category === 'Emergency Room' && b.status === 'Available').length;

  const specialties = [
    { name: 'Cardiology', desc: 'Advanced heart care, state-of-the-art cath labs, and preventive cardiology treatments.', icon: Heart, color: '#0F4C81' },
    { name: 'Pediatrics', desc: 'Comprehensive neonatal support, child immunization, and compassionate infant nursing care.', icon: ShieldCheck, color: '#14B8A6' },
    { name: 'Neurology', desc: 'High-definition neuro-navigation surgeries, stroke therapies, and neural diagnostics.', icon: Activity, color: '#10B981' },
    { name: 'Orthopedics', desc: 'Joint replacement surgeries, trauma management, and structured physical rehab.', icon: Stethoscope, color: '#F59E0B' }
  ];

  const hospitalSpecs = {
    clinical: [
      { label: 'Total Inpatient Beds', value: '500+ Beds capacity' },
      { label: 'Active Care Specialists', value: '50+ Board Certified Doctors' },
      { label: 'Specialized Clinics', value: '20+ Multi-specialty Departments' },
      { label: 'Robotic Pharmacy', value: '24/7 Automated medicine dispensing' }
    ],
    technological: [
      { label: 'Imaging Equipment', value: '3 Tesla High-Field MRI Scanner' },
      { label: 'CT Scanning System', value: '256-Slice Ultra-Fast CT Scanner' },
      { label: 'Robotic Surgery Suite', value: 'da Vinci Robotic Surgical Arm' },
      { label: 'Clinical Database', value: 'Secure FHIR Compliant Patient Cloud' }
    ]
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      
      {/* Redesigned Hero Section with Full-Bleed Hospital Background Image */}
      <section className="hero-section-bg" style={styles.heroSection}>
        <div style={styles.heroContent}>
          {/* Fading text overlays background */}
          <div style={styles.heroText} className="animate-slide-up">
            <div style={{ display: 'flex' }}>
              <span className="badge badge-success" style={{ gap: '6px', background: 'rgba(20, 184, 166, 0.25)', color: '#14B8A6', border: '1px solid rgba(20,184,166,0.3)' }}>
                <Award size={14} /> National Medical Excellence Standard
              </span>
            </div>
            
            <h1 style={styles.heroTitle}>
              Compassionate Healing, <br />
              <span style={styles.gradientText}>Advanced Healthcare</span>
            </h1>
            
            <p style={styles.heroSubtitle}>
              Sanjeevani Care Hospital blends premium medical software systems with state-of-the-art surgical facilities. Access real-time patient charts, book specialist consultations, and track ICU beds instantly.
            </p>
            
            <div style={styles.heroActions}>
              <button 
                onClick={() => onNavigate('auth')} 
                className="btn btn-primary" 
                style={styles.heroBtn}
              >
                Access Secure Portal <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => {
                  const element = document.getElementById('details');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }} 
                className="btn btn-outline" 
                style={{ ...styles.heroBtn, color: '#ffffff', borderColor: 'rgba(255,255,255,0.4)' }}
              >
                View Specifications
              </button>
            </div>

            {/* Live Bed Tracker Widget */}
            <div style={styles.liveBedStatus}>
              <Bed size={22} color="#14B8A6" />
              <div>
                <span style={styles.liveBedTitle}>Live Inpatient Tracker</span>
                <span style={styles.liveBedDetails}>
                  <strong>{availableBeds}</strong> of {totalBeds} Critical Care Beds Vacant ({icuBeds} ICU, {erBeds} ER)
                </span>
              </div>
              <span style={styles.pulseIndicator} />
            </div>
          </div>
        </div>
      </section>

      {/* Grid: Surgical Stats Cards */}
      <section style={styles.statsSection}>
        <div style={styles.sectionWidth}>
          <div className="grid-4" style={{ gap: '32px' }}>
            <div className="glass-card animate-slide-up" style={styles.statCard}>
              <span style={styles.statNum}>99.8%</span>
              <span style={styles.statLabel}>Surgical Success Rate</span>
            </div>
            <div className="glass-card animate-slide-up" style={styles.statCard}>
              <span style={styles.statNum}>15min</span>
              <span style={styles.statLabel}>Avg. Emergency Response</span>
            </div>
            <div className="glass-card animate-slide-up" style={styles.statCard}>
              <span style={styles.statNum}>20+</span>
              <span style={styles.statLabel}>Clinical Specialties</span>
            </div>
            <div className="glass-card animate-slide-up" style={styles.statCard}>
              <span style={styles.statNum}>24/7</span>
              <span style={styles.statLabel}>Robotic Pharmacy</span>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Departments Section */}
      <section id="departments" style={styles.departmentsSection}>
        <div style={styles.sectionWidth}>
          <h2 style={styles.sectionTitle}>
            Specialized <span style={styles.gradientText}>Clinical Departments</span>
          </h2>
          <p style={styles.sectionSubtitle}>
            Our medical programs achieve industry-leading treatment rates through robotic precision and advanced laboratory diagnostics.
          </p>

          <div className="grid-4" style={{ marginTop: '48px', gap: '32px' }}>
            {specialties.map((spec, index) => {
              const Icon = spec.icon;
              return (
                <div key={index} className="glass-card spec-card animate-slide-up" style={styles.specCard}>
                  <div style={{ ...styles.specIconBox, backgroundColor: spec.color + '18' }}>
                    <Icon size={24} color={spec.color} />
                  </div>
                  <h3 style={styles.specName}>{spec.name}</h3>
                  <p style={styles.specDesc}>{spec.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hospital Detailed Specifications & Address Area */}
      <section id="details" style={styles.detailsSection}>
        <div style={styles.sectionWidth} className="grid-2">
          {/* Detailed Info Tabs Card */}
          <div className="glass-card animate-slide-up" style={{ margin: 0 }}>
            <h3 style={styles.detailsTitle}>
              <Info size={22} color="var(--primary)" style={{ marginRight: '8px', verticalAlign: 'middle' }} /> 
              Hospital Resource & Tech Specifications
            </h3>
            
            <div style={styles.tabHeader}>
              <button 
                onClick={() => setActiveTab('clinical')}
                style={{
                  ...styles.tabLink,
                  borderBottomColor: activeTab === 'clinical' ? 'var(--primary)' : 'transparent',
                  color: activeTab === 'clinical' ? 'var(--primary)' : 'var(--text-muted)'
                }}
              >
                Clinical Assets
              </button>
              <button 
                onClick={() => setActiveTab('technological')}
                style={{
                  ...styles.tabLink,
                  borderBottomColor: activeTab === 'technological' ? 'var(--primary)' : 'transparent',
                  color: activeTab === 'technological' ? 'var(--primary)' : 'var(--text-muted)'
                }}
              >
                Medical Technology
              </button>
            </div>

            <div style={{ marginTop: '24px' }}>
              {hospitalSpecs[activeTab].map((spec, index) => (
                <div key={index} style={styles.specRow}>
                  <span style={styles.specLabel}>{spec.label}</span>
                  <span style={styles.specValue}>{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location Address & Contact Card */}
          <div className="glass-card animate-slide-up" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyBetween: 'space-between', gap: '24px' }}>
            <div>
              <h3 style={styles.detailsTitle}>
                <MapPin size={22} color="var(--secondary)" style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Address & Coordinates
              </h3>
              <p style={styles.addressText}>
                Sanjeevani Care Tower,<br />
                Kowdiar Palace Road, Kowdiar Post Office,<br />
                Thiruvananthapuram, Kerala - 695003
              </p>
            </div>

            <div style={styles.divider} />

            <div>
              <h3 style={{ ...styles.detailsTitle, fontSize: '1.1rem', marginBottom: '14px' }}>Emergency Care Support</h3>
              <div style={styles.contactItem}>
                <Phone size={18} color="var(--danger)" />
                <span style={styles.contactText}><strong>Emergency Desk:</strong> +91 98765 43210</span>
              </div>
              <div style={styles.contactItem}>
                <Phone size={18} color="var(--primary)" />
                <span style={styles.contactText}><strong>General Inquiries:</strong> +91 471 243 0000</span>
              </div>
              <div style={styles.contactItem}>
                <Mail size={18} color="var(--secondary)" />
                <span style={styles.contactText}><strong>Email Support:</strong> info@sanjeevani.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Team Spotlight Grid */}
      <section style={styles.teamSection}>
        <div style={styles.sectionWidth} className="grid-2">
          {/* Medical team graphic */}
          <div style={styles.teamImageContainer}>
            <div className="glass-card animate-slide-up float-slow" style={{ padding: '12px', overflow: 'hidden', margin: 0 }}>
              <img 
                src="/images/doctors_team.png" 
                alt="Sanjeevani Care Medical Team" 
                style={styles.teamImage}
              />
            </div>
          </div>

          {/* Active specialist roster profiles */}
          <div style={styles.teamContent}>
            <h2 style={{ ...styles.sectionTitle, textAlign: 'left', marginBottom: '10px' }}>
              Our Specialists Panel
            </h2>
            <p style={styles.teamText}>
              Meet the board-certified consultants currently supervising our inpatient and outpatient clinics.
            </p>

            <div className="grid-2" style={{ gap: '20px', marginTop: '10px' }}>
              {doctors.slice(0, 4).map((doc) => (
                <div key={doc.id} className="glass-card animate-slide-up" style={{ margin: 0, padding: '24px', borderLeft: '4px solid var(--primary-light)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <DoctorIcon size={16} color="var(--primary-light)" />
                    <h4 style={{ fontSize: '1rem', fontWeight: 800 }}>{doc.name}</h4>
                  </div>
                  <span className="badge badge-info" style={{ marginTop: '8px', marginBottom: '8px', fontSize: '0.68rem', padding: '4px 10px' }}>
                    {doc.specialty}
                  </span>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location: {doc.room}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>{doc.schedule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Call to Action */}
      <section style={styles.ctaFooter}>
        <div style={styles.ctaCard} className="graphic-header animate-slide-up">
          <div className="graphic-header-overlay" />
          <div className="graphic-header-content" style={styles.ctaContent}>
            <h3>Ready to Experience Sanjeevani Care?</h3>
            <p>Access patient health charts, schedule specialist consults, or check emergency ward bed queues.</p>
            <button 
              onClick={() => onNavigate('auth')} 
              className="btn btn-secondary animate-heartbeat" 
              style={{ marginTop: '24px', gap: '10px' }}
            >
              Enter Clinic Dashboard Portal <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  container: {
    paddingTop: '0px',
    background: 'transparent',
    minHeight: '100vh',
    position: 'relative',
    zIndex: 2
  },
  heroSection: {
    padding: '180px 48px 140px 48px',
    position: 'relative',
    minHeight: '85vh',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden'
  },
  heroContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    position: 'relative',
    zIndex: 10
  },
  heroText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    maxWidth: '680px'
  },
  heroTitle: {
    fontFamily: 'var(--font-header)',
    fontSize: '3.8rem',
    fontWeight: 850,
    lineHeight: '1.15',
    color: '#ffffff',
    letterSpacing: '-0.03em'
  },
  gradientText: {
    background: 'linear-gradient(135deg, var(--secondary), #38BDF8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  heroSubtitle: {
    fontSize: '1.1rem',
    lineHeight: '1.65',
    color: 'rgba(255, 255, 255, 0.9)',
    maxWidth: '650px'
  },
  heroActions: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap'
  },
  heroBtn: {
    padding: '16px 32px',
    fontSize: '1rem',
    borderRadius: 'var(--radius-sm)'
  },
  liveBedStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '18px',
    padding: '16px 20px',
    maxWidth: '450px',
    marginTop: '10px',
    background: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    backdropFilter: 'var(--glass-blur)'
  },
  liveBedTitle: {
    display: 'block',
    fontSize: '0.75rem',
    fontWeight: 800,
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: '0.05em'
  },
  liveBedDetails: {
    display: 'block',
    fontSize: '0.88rem',
    color: '#ffffff',
    marginTop: '3px'
  },
  pulseIndicator: {
    marginLeft: 'auto',
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent)',
    boxShadow: '0 0 12px var(--accent)',
    animation: 'heartbeat 1.8s infinite ease-in-out'
  },
  statsSection: {
    padding: '48px 48px',
    background: 'rgba(15, 76, 129, 0.02)',
    borderTop: '1px solid var(--border)',
    borderBottom: '1px solid var(--border)'
  },
  sectionWidth: {
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%'
  },
  statCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '36px',
    textAlign: 'center',
    margin: 0
  },
  statNum: {
    fontFamily: 'var(--font-header)',
    fontSize: '2.8rem',
    fontWeight: 800,
    background: 'linear-gradient(135deg, var(--primary-light), var(--secondary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    lineHeight: '1'
  },
  statLabel: {
    fontSize: '0.88rem',
    fontWeight: 700,
    color: 'var(--text-muted)',
    marginTop: '8px'
  },
  departmentsSection: {
    padding: '120px 48px'
  },
  sectionTitle: {
    fontFamily: 'var(--font-header)',
    fontSize: '2.6rem',
    fontWeight: 800,
    textAlign: 'center',
    color: 'var(--text-main)'
  },
  sectionSubtitle: {
    fontSize: '1.05rem',
    color: 'var(--text-muted)',
    textAlign: 'center',
    maxWidth: '640px',
    margin: '14px auto 0 auto',
    lineHeight: '1.6'
  },
  specCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    margin: 0,
    padding: '30px',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
  },
  specIconBox: {
    width: '52px',
    height: '52px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  specName: {
    fontSize: '1.25rem',
    color: 'var(--text-main)',
    fontWeight: 700
  },
  specDesc: {
    fontSize: '0.88rem',
    color: 'var(--text-muted)',
    lineHeight: '1.55'
  },
  detailsSection: {
    padding: '0 48px 100px 48px'
  },
  detailsTitle: {
    fontSize: '1.2rem',
    fontWeight: 700,
    color: 'var(--text-main)',
    marginBottom: '20px'
  },
  tabHeader: {
    display: 'flex',
    gap: '20px',
    borderBottom: '1px solid var(--border)'
  },
  tabLink: {
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    padding: '10px 0',
    cursor: 'pointer',
    fontFamily: 'var(--font-header)',
    fontSize: '0.92rem',
    fontWeight: 600,
    transition: 'var(--transition)'
  },
  specRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '16px 0',
    borderBottom: '1px solid var(--border)',
    fontSize: '0.92rem'
  },
  specValue: {
    fontWeight: 700,
    color: 'var(--text-main)'
  },
  addressText: {
    fontSize: '1.1rem',
    lineHeight: '1.7',
    color: 'var(--text-muted)',
    marginTop: '12px'
  },
  divider: {
    height: '1px',
    backgroundColor: 'var(--border)',
    width: '100%'
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '14px'
  },
  contactText: {
    fontSize: '0.92rem',
    color: 'var(--text-main)'
  },
  teamSection: {
    padding: '120px 48px',
    background: 'rgba(20, 184, 166, 0.02)',
    borderTop: '1px solid var(--border)',
    borderBottom: '1px solid var(--border)'
  },
  teamImageContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  teamImage: {
    width: '100%',
    height: '380px',
    objectFit: 'cover',
    borderRadius: '16px',
    display: 'block'
  },
  teamContent: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '18px',
    paddingLeft: '32px'
  },
  teamText: {
    fontSize: '1.02rem',
    lineHeight: '1.65',
    color: 'var(--text-muted)'
  },
  bulletList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    marginTop: '10px'
  },
  bulletItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '0.92rem',
    fontWeight: 600,
    color: 'var(--text-main)'
  },
  ctaFooter: {
    padding: '60px 48px 120px 48px',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%'
  },
  ctaCard: {
    margin: 0,
    borderRadius: 'var(--radius-lg)',
    padding: '60px 0'
  },
  ctaContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '12px'
  }
};
