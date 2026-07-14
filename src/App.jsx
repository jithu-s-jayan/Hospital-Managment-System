import React, { useState, useContext, useEffect } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Shared/Navbar';
import Sidebar from './components/Shared/Sidebar';
import Chatbot from './components/Shared/Chatbot';
import LandingPage from './components/LandingPage';
import AuthPages from './components/Auth/AuthPages';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import DoctorDashboard from './components/Dashboard/DoctorDashboard';
import ReceptionistDashboard from './components/Dashboard/ReceptionistDashboard';
import PatientDashboard from './components/Dashboard/PatientDashboard';

function AppContent() {
  const { user } = useContext(AppContext);
  
  // view state: landing | auth | admin-dashboard | doctor-dashboard | receptionist-dashboard | patient-dashboard
  const [view, setView] = useState('landing');
  const [currentTab, setCurrentTab] = useState('overview');

  const handleNavigate = (targetView, defaultTab = 'overview') => {
    setView(targetView);
    setCurrentTab(defaultTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync routing back to landing if user logs out manually
  useEffect(() => {
    if (!user && view !== 'landing' && view !== 'auth') {
      setView('landing');
    }
  }, [user, view]);

  return (
    <div className="app-container">
      {/* Top Header Navbar */}
      <Navbar onNavigate={handleNavigate} />

      {/* Role Sidebar - visible only if logged in */}
      {user && (
        <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />
      )}

      {/* Main Content Area */}
      <main 
        className="main-content"
        style={{
          marginLeft: user ? '280px' : '0px',
          padding: user ? '120px 48px 48px 48px' : '0px',
        }}
      >
        {view === 'landing' && (
          <LandingPage onNavigate={handleNavigate} />
        )}
        
        {view === 'auth' && (
          <AuthPages onNavigate={handleNavigate} />
        )}
        
        {view === 'admin-dashboard' && user && (
          <AdminDashboard currentTab={currentTab} />
        )}
        
        {view === 'doctor-dashboard' && user && (
          <DoctorDashboard currentTab={currentTab} onNavigateTab={setCurrentTab} />
        )}
        
        {view === 'receptionist-dashboard' && user && (
          <ReceptionistDashboard currentTab={currentTab} />
        )}
        
        {view === 'patient-dashboard' && user && (
          <PatientDashboard currentTab={currentTab} />
        )}
      </main>

      {/* Persistent AI Health Assistant Chatbot */}
      <Chatbot />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
