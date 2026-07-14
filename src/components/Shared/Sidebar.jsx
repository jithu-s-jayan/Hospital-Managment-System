import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  BedDouble, 
  Users, 
  TrendingUp, 
  Calendar, 
  FileSpreadsheet, 
  Heart, 
  FileText, 
  ClipboardList, 
  PlusCircle, 
  AlertOctagon, 
  CreditCard,
  QrCode,
  Pill
} from 'lucide-react';

export default function Sidebar({ currentTab, onTabChange }) {
  const { user } = useContext(AppContext);

  if (!user) return null;

  // Determine menu items by role
  const getMenuItems = () => {
    switch (user.role) {
      case 'Admin':
        return [
          { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'beds', label: 'Bed Tracker', icon: BedDouble },
          { id: 'doctors', label: 'Doctors Management', icon: Users },
          { id: 'revenue', label: 'Revenue Analytics', icon: TrendingUp }
        ];
      case 'Doctor':
        return [
          { id: 'dashboard', label: 'My Roster & Profile', icon: Users },
          { id: 'appointments', label: 'Patient Appointments', icon: Calendar },
          { id: 'prescriptions', label: 'Prescriptions Console', icon: ClipboardList },
          { id: 'lab-results', label: 'Lab Reports Review', icon: FileSpreadsheet }
        ];
      case 'Receptionist':
        return [
          { id: 'register', label: 'Patient Register', icon: PlusCircle },
          { id: 'scheduler', label: 'Appointment Booking', icon: Calendar },
          { id: 'emergency', label: 'Emergency Queue', icon: AlertOctagon },
          { id: 'pharmacy', label: 'Pharmacy Stock', icon: Pill },
          { id: 'billing', label: 'Invoices & Billing', icon: CreditCard }
        ];
      case 'Patient':
        return [
          { id: 'portal', label: 'My Health Profile', icon: Users },
          { id: 'booking', label: 'Book Appointment', icon: Calendar },
          { id: 'prescriptions', label: 'My Prescriptions', icon: ClipboardList },
          { id: 'lab-results', label: 'My Lab Reports', icon: FileSpreadsheet },
          { id: 'billing', label: 'Billing & Invoices', icon: CreditCard }
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside style={styles.sidebar} className="sidebar-container">
      <div style={styles.menuHeader}>
        <span style={styles.roleTitle}>{user.role} Dashboard</span>
        <div style={styles.divider} />
      </div>

      <ul style={styles.navList}>
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentTab === item.id;
          return (
            <li key={item.id}>
              <button
                onClick={() => onTabChange(item.id)}
                style={{
                  ...styles.navBtn,
                  background: isActive ? 'linear-gradient(135deg, rgba(15, 76, 129, 0.1), rgba(20, 184, 166, 0.15))' : 'transparent',
                  borderColor: isActive ? 'var(--primary-light)' : 'transparent',
                  color: isActive ? 'var(--primary-light)' : 'var(--text-main)',
                  fontWeight: isActive ? '700' : '500'
                }}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <IconComponent 
                  size={18} 
                  color={isActive ? 'var(--primary-light)' : 'var(--text-muted)'} 
                  style={{ transition: 'var(--transition)' }}
                />
                <span>{item.label}</span>
                {isActive && <div style={styles.activeIndicator} />}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Quick Status Info at Bottom */}
      <div style={styles.statusPanel} className="glass-card">
        <span style={styles.statusTitle}>System Health</span>
        <div style={styles.statusItem}>
          <span style={styles.statusDot} />
          <span style={styles.statusText}>All nodes operational</span>
        </div>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    position: 'fixed',
    top: '75px',
    left: 0,
    bottom: 0,
    width: '280px',
    background: 'var(--bg-sidebar)',
    backdropFilter: 'var(--glass-blur)',
    borderRight: '1px solid var(--border)',
    padding: '30px 20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    zIndex: 999,
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition)'
  },
  menuHeader: {
    marginBottom: '20px'
  },
  roleTitle: {
    fontFamily: 'var(--font-header)',
    fontSize: '0.8rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: 'var(--text-muted)',
    display: 'block',
    paddingLeft: '12px',
    marginBottom: '10px'
  },
  divider: {
    height: '1px',
    background: 'var(--border)',
    width: '100%'
  },
  navList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1
  },
  navBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '14px 18px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid transparent',
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    textAlign: 'left',
    transition: 'var(--transition)',
    position: 'relative'
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: '25%',
    height: '50%',
    width: '4px',
    backgroundColor: 'var(--primary)',
    borderRadius: '0 4px 4px 0'
  },
  statusPanel: {
    padding: '14px',
    fontSize: '0.8rem',
    borderRadius: 'var(--radius-sm)',
    background: 'rgba(255, 255, 255, 0.3)'
  },
  statusTitle: {
    fontWeight: 700,
    color: 'var(--text-muted)',
    display: 'block',
    marginBottom: '6px'
  },
  statusItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  statusDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent)',
    boxShadow: '0 0 8px var(--accent)'
  },
  statusText: {
    color: 'var(--text-main)',
    fontWeight: 500
  }
};
