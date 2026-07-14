import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { Bell, Sun, Moon, LogOut, ShieldAlert, Award, User, Layers } from 'lucide-react';

export default function Navbar({ onNavigate }) {
  const { theme, toggleTheme, user, logout, notifications } = useContext(AppContext);
  const [showNotif, setShowNotif] = useState(false);

  return (
    <nav className="navbar" style={styles.nav}>
      {/* Brand Logo */}
      <div style={styles.brand} onClick={() => onNavigate('landing')} className="clickable-logo">
        <svg width="40" height="40" viewBox="0 0 100 100" style={styles.logoSvg}>
          {/* Medical Cross Background */}
          <rect x="38" y="10" width="24" height="80" rx="6" fill="#14B8A6" opacity="0.8" />
          <rect x="10" y="38" width="80" height="24" rx="6" fill="#14B8A6" opacity="0.8" />
          
          {/* Core Hospital Cross */}
          <rect x="42" y="20" width="16" height="60" rx="4" fill="#0F4C81" />
          <rect x="20" y="42" width="60" height="16" rx="4" fill="#0F4C81" />

          {/* Glowing pulse core */}
          <circle cx="50" cy="50" r="10" fill="#10B981" />

          {/* Heartbeat trace */}
          <path
            d="M 25,50 L 40,50 L 45,35 L 50,65 L 55,42 L 60,55 L 65,50 L 75,50"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={styles.brandText}>
          <span style={styles.hospitalName}>Sanjeevani</span>
          <span style={styles.hospitalTagline}>Care Hospital</span>
        </div>
      </div>

      {/* Navigation Controls */}
      <div style={styles.controls}>
        {/* Theme Toggle */}
        <button onClick={toggleTheme} style={styles.iconBtn} title="Toggle Theme" className="theme-toggle-btn">
          {theme === 'light' ? (
            <Moon size={20} color="var(--text-main)" />
          ) : (
            <Sun size={20} color="var(--text-main)" />
          )}
        </button>

        {/* Notifications Dropdown */}
        <div style={styles.notifWrapper}>
          <button 
            onClick={() => setShowNotif(!showNotif)} 
            style={styles.iconBtn} 
            title="Notifications"
            className="notif-bell"
          >
            <Bell size={20} color="var(--text-main)" />
            {notifications.length > 0 && (
              <span style={styles.badge}>{notifications.length}</span>
            )}
          </button>

          {showNotif && (
            <div style={styles.notifDropdown} className="glass-card animate-slide-up">
              <h4 style={styles.notifHeader}>Recent Notifications</h4>
              <div style={styles.notifList}>
                {notifications.map((notif) => (
                  <div key={notif.id} style={styles.notifItem}>
                    <span style={{
                      ...styles.notifDot,
                      backgroundColor: notif.type === 'danger' ? 'var(--danger)' : notif.type === 'success' ? 'var(--accent)' : 'var(--primary)'
                    }} />
                    <div style={styles.notifContent}>
                      <p style={styles.notifText}>{notif.message}</p>
                      <span style={styles.notifTime}>{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User profile controls */}
        {user ? (
          <div style={styles.userProfile}>
            <div style={styles.avatar}>
              <User size={16} color="#FFFFFF" />
            </div>
            <div style={styles.userInfo}>
              <span style={styles.userName}>{user.name}</span>
              <span style={styles.userRoleBadge} className="badge-success">
                {user.role}
              </span>
            </div>
            <button onClick={logout} style={styles.logoutBtn} title="Sign Out">
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        ) : (
          <button 
            onClick={() => onNavigate('auth')} 
            className="btn btn-primary"
            style={{ padding: '8px 18px', fontSize: '0.9rem' }}
          >
            Access Portal
          </button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '75px',
    background: 'var(--bg-sidebar)',
    backdropFilter: 'var(--glass-blur)',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 40px',
    zIndex: 1000,
    boxShadow: 'var(--shadow-sm)'
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer'
  },
  logoSvg: {
    filter: 'drop-shadow(0px 4px 10px rgba(20, 184, 166, 0.3))'
  },
  brandText: {
    display: 'flex',
    flexDirection: 'column'
  },
  hospitalName: {
    fontFamily: 'var(--font-header)',
    fontSize: '1.4rem',
    fontWeight: 800,
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.02em',
    lineHeight: '1.1'
  },
  hospitalTagline: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase'
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  iconBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: 'var(--border)'
    }
  },
  badge: {
    position: 'absolute',
    top: '2px',
    right: '2px',
    backgroundColor: 'var(--danger)',
    color: '#ffffff',
    fontSize: '0.65rem',
    fontWeight: 700,
    borderRadius: '50%',
    width: '16px',
    height: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  notifWrapper: {
    position: 'relative'
  },
  notifDropdown: {
    position: 'absolute',
    top: '45px',
    right: 0,
    width: '320px',
    maxHeight: '400px',
    overflowY: 'auto',
    zIndex: 1001,
    padding: '16px'
  },
  notifHeader: {
    fontSize: '0.95rem',
    marginBottom: '12px',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '8px',
    color: 'var(--text-main)'
  },
  notifList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  notifItem: {
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-start',
    padding: '8px',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'rgba(15, 76, 129, 0.02)'
  },
  notifDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    marginTop: '6px',
    flexShrink: 0
  },
  notifContent: {
    display: 'flex',
    flexDirection: 'column'
  },
  notifText: {
    fontSize: '0.82rem',
    color: 'var(--text-main)',
    lineHeight: '1.3'
  },
  notifTime: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    marginTop: '2px'
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    borderLeft: '1px solid var(--border)',
    paddingLeft: '20px'
  },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column'
  },
  userName: {
    fontSize: '0.85rem',
    fontWeight: 700,
    color: 'var(--text-main)'
  },
  userRoleBadge: {
    fontSize: '0.65rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    color: 'var(--secondary)',
    letterSpacing: '0.02em',
    marginTop: '2px'
  },
  logoutBtn: {
    background: 'rgba(239, 68, 68, 0.08)',
    border: 'none',
    color: 'var(--danger)',
    padding: '6px 12px',
    borderRadius: 'var(--radius-sm)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    '&:hover': {
      background: 'rgba(239, 68, 68, 0.15)'
    }
  }
};
