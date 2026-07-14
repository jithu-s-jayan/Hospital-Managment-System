import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { ArrowLeft, User, Mail, Lock, Phone, MapPin, Hash, Shield } from 'lucide-react';

export default function AuthPages({ onNavigate }) {
  const { login, registerPatient } = useContext(AppContext);
  const [view, setView] = useState('login'); // login | signup | forgot
  const [role, setRole] = useState('Patient'); // Admin | Doctor | Receptionist | Patient
  
  // Login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [patientName, setPatientName] = useState('');
  const [loginError, setLoginError] = useState('');

  // Sign up fields (Patient registration)
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [phone, setPhone] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [bloodType, setBloodType] = useState('O+');
  const [address, setAddress] = useState('');
  const [signupError, setSignupError] = useState('');

  // Forgot password
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  // Auto-fill credentials helper
  const handleQuickFill = () => {
    if (role === 'Admin') {
      setEmail('admin@sanjeevani.com');
      setPassword('admin123');
    } else if (role === 'Doctor') {
      setEmail('a.menon@sanjeevani.com');
      setPassword('doc123');
    } else if (role === 'Receptionist') {
      setEmail('receptionist@sanjeevani.com');
      setPassword('rec123');
    } else {
      setEmail('madhavan.nair@email.com');
      setPassword('pat123');
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setLoginError('Please enter both email and password.');
      return;
    }
    setLoginError('');
    if (role === 'Patient' && !patientName.trim()) {
      setLoginError('Please enter your full name.');
      return;
    }
    const success = login(email, password, role, patientName);
    if (success) {
      // Direct user to role dashboard
      if (role === 'Admin') onNavigate('admin-dashboard', 'overview');
      else if (role === 'Doctor') onNavigate('doctor-dashboard', 'dashboard');
      else if (role === 'Receptionist') onNavigate('receptionist-dashboard', 'register');
      else onNavigate('patient-dashboard', 'portal');
    } else {
      setLoginError('Invalid credentials entered.');
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (!name || !age || !phone || !signupEmail || !address) {
      setSignupError('All fields are required.');
      return;
    }
    setSignupError('');
    const registered = registerPatient({
      name,
      age: parseInt(age, 10),
      gender,
      phone,
      email: signupEmail,
      address,
      bloodType
    });

    if (registered) {
      // Auto login patient
      login(signupEmail, 'password123', 'Patient');
      onNavigate('patient-dashboard', 'my-qr');
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
  };

  return (
    <div style={styles.outerContainer} className="animate-fade-in">
      <div style={styles.backBtnWrapper}>
        <button onClick={() => onNavigate('landing')} style={styles.backBtn}>
          <ArrowLeft size={16} /> Back to Landing Page
        </button>
      </div>

      <div style={styles.cardContainer} className="glass-card">
        {/* VIEW: LOGIN */}
        {view === 'login' && (
          <div>
            <h2 style={styles.title}>Sanjeevani Care</h2>
            <p style={styles.subtitle}>Log in to access your secure clinical workspace.</p>

            {/* Role Switcher Tabs */}
            <div style={styles.tabs}>
              {['Admin', 'Doctor', 'Receptionist', 'Patient'].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setRole(r);
                    setEmail('');
                    setPassword('');
                    setPatientName('');
                  }}
                  style={{
                    ...styles.tabBtn,
                    borderBottomColor: role === r ? 'var(--primary)' : 'transparent',
                    color: role === r ? 'var(--primary)' : 'var(--text-muted)',
                    fontWeight: role === r ? '700' : '500'
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            <form onSubmit={handleLoginSubmit} style={styles.form}>
              {loginError && <p style={styles.errorText}>{loginError}</p>}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div style={styles.inputIconWrapper}>
                  <Mail size={16} style={styles.inputIcon} />
                  <input
                    type="email"
                    className="form-control"
                    placeholder="name@sanjeevani.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.inputControl}
                  />
                </div>
              </div>

              {/* Full Name — only shown for Patient role */}
              {role === 'Patient' && (
                <div className="form-group">
                  <label className="form-label">Your Full Name</label>
                  <div style={styles.inputIconWrapper}>
                    <User size={16} style={styles.inputIcon} />
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Rahul Nair"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      style={styles.inputControl}
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={styles.inputIconWrapper}>
                  <Lock size={16} style={styles.inputIcon} />
                  <input
                    type="password"
                    className="form-control"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.inputControl}
                  />
                </div>
              </div>

              <div style={styles.forgotRow}>
                <button
                  type="button"
                  onClick={() => setView('forgot')}
                  style={styles.textLink}
                >
                  Forgot password?
                </button>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Login Workspace
                </button>
                <button
                  type="button"
                  onClick={handleQuickFill}
                  className="btn btn-outline"
                  title="Auto-fill credentials for testing"
                  style={{ padding: '12px' }}
                >
                  <Shield size={18} color="var(--primary)" />
                </button>
              </div>

              <p style={styles.footerText}>
                Are you a new patient?{' '}
                <button type="button" onClick={() => setView('signup')} style={styles.textLinkBold}>
                  Register Account
                </button>
              </p>
            </form>
          </div>
        )}

        {/* VIEW: SIGN UP (PATIENT REGISTRATION) */}
        {view === 'signup' && (
          <div>
            <h2 style={styles.title}>Register Medical Account</h2>
            <p style={styles.subtitle}>Create a digital card to track history and book appointments.</p>

            <form onSubmit={handleSignupSubmit} style={styles.form}>
              {signupError && <p style={styles.errorText}>{signupError}</p>}

              <div style={styles.grid2Inline}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div style={styles.inputIconWrapper}>
                    <User size={16} style={styles.inputIcon} />
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={styles.inputControl}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Age</label>
                  <div style={styles.inputIconWrapper}>
                    <Hash size={16} style={styles.inputIcon} />
                    <input
                      type="number"
                      className="form-control"
                      placeholder="28"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      style={styles.inputControl}
                    />
                  </div>
                </div>
              </div>

              <div style={styles.grid2Inline}>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select
                    className="form-control"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    style={{ height: '45px', padding: '10px' }}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Blood Type</label>
                  <select
                    className="form-control"
                    value={bloodType}
                    onChange={(e) => setBloodType(e.target.value)}
                    style={{ height: '45px', padding: '10px' }}
                  >
                    <option>O+</option>
                    <option>O-</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Phone</label>
                <div style={styles.inputIconWrapper}>
                  <Phone size={16} style={styles.inputIcon} />
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={styles.inputControl}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div style={styles.inputIconWrapper}>
                  <Mail size={16} style={styles.inputIcon} />
                  <input
                    type="email"
                    className="form-control"
                    placeholder="jane@email.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    style={styles.inputControl}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Residential Address</label>
                <div style={styles.inputIconWrapper}>
                  <MapPin size={16} style={styles.inputIcon} />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="456 Oakwood St, City"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    style={styles.inputControl}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                Register Account & Login
              </button>

              <p style={styles.footerText}>
                Already registered?{' '}
                <button type="button" onClick={() => setView('login')} style={styles.textLinkBold}>
                  Login Portal
                </button>
              </p>
            </form>
          </div>
        )}

        {/* VIEW: FORGOT PASSWORD */}
        {view === 'forgot' && (
          <div>
            <h2 style={styles.title}>Recover Credentials</h2>
            <p style={styles.subtitle}>Enter email to receive security reset link.</p>

            {forgotSent ? (
              <div style={styles.successBox}>
                <Shield size={32} color="var(--accent)" style={{ marginBottom: '10px' }} />
                <h4>Security Link Transmitted</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                  A credential recovery token was forwarded to <strong>{forgotEmail}</strong>. Please verify inbox.
                </p>
                <button
                  onClick={() => {
                    setView('login');
                    setForgotSent(false);
                    setForgotEmail('');
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '20px' }}
                >
                  Return to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} style={styles.form}>
                <div className="form-group">
                  <label className="form-label">Registered Email</label>
                  <div style={styles.inputIconWrapper}>
                    <Mail size={16} style={styles.inputIcon} />
                    <input
                      type="email"
                      className="form-control"
                      placeholder="name@domain.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      style={styles.inputControl}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                  Transmit Recovery Link
                </button>

                <p style={styles.footerText}>
                  Cancel and{' '}
                  <button type="button" onClick={() => setView('login')} style={styles.textLinkBold}>
                    Return to Login
                  </button>
                </p>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  outerContainer: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.05), transparent 60%)',
    padding: '40px 20px',
    paddingTop: '100px'
  },
  backBtnWrapper: {
    width: '100%',
    maxWidth: '450px',
    marginBottom: '15px'
  },
  backBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'color 0.2s',
    '&:hover': {
      color: 'var(--primary)'
    }
  },
  cardContainer: {
    width: '100%',
    maxWidth: '450px',
    padding: '36px'
  },
  title: {
    fontFamily: 'var(--font-header)',
    fontSize: '1.6rem',
    fontWeight: 800,
    color: 'var(--text-main)',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: '0.82rem',
    color: 'var(--text-muted)',
    textAlign: 'center',
    marginTop: '6px',
    marginBottom: '24px',
    lineHeight: '1.4'
  },
  tabs: {
    display: 'flex',
    borderBottom: '1px solid var(--border)',
    marginBottom: '24px'
  },
  tabBtn: {
    flex: 1,
    padding: '10px 0',
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    cursor: 'pointer',
    fontSize: '0.82rem',
    fontFamily: 'var(--font-header)',
    transition: 'var(--transition)',
    outline: 'none'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  inputIconWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  },
  inputIcon: {
    position: 'absolute',
    left: '14px',
    color: 'var(--text-muted)',
    pointerEvents: 'none'
  },
  inputControl: {
    width: '100%',
    paddingLeft: '42px',
    height: '45px'
  },
  forgotRow: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '15px'
  },
  textLink: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-muted)',
    fontSize: '0.78rem',
    cursor: 'pointer',
    transition: 'color 0.2s',
    '&:hover': {
      color: 'var(--primary)'
    }
  },
  textLinkBold: {
    background: 'transparent',
    border: 'none',
    color: 'var(--primary-light)',
    fontWeight: 700,
    cursor: 'pointer',
    '&:hover': {
      textDecoration: 'underline'
    }
  },
  footerText: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    textAlign: 'center',
    marginTop: '20px'
  },
  errorText: {
    color: 'var(--danger)',
    fontSize: '0.8rem',
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    padding: '8px 12px',
    borderRadius: '8px',
    marginBottom: '12px',
    fontWeight: 600,
    textAlign: 'center'
  },
  grid2Inline: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px'
  },
  successBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '20px 0'
  }
};
