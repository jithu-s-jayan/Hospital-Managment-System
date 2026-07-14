import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

// Prepopulated South Indian Doctors data with complete duty roster details
const INITIAL_DOCTORS = [
  { id: 'doc-1', name: 'Dr. Anjali Menon', specialty: 'Cardiology', room: 'Clinic 302', email: 'a.menon@sanjeevani.com', phone: '+91 98765 43210', schedule: 'Mon, Wed, Fri (9 AM - 2 PM)', dutyDays: 'Mon, Wed, Fri', dutyHours: '09:00 AM – 02:00 PM', roundsTime: 'General Ward: 10:00 AM | ICU Ward: 01:00 PM', qualification: 'MBBS, MD (Cardiology)', experience: '14 Years', registrationNo: 'KMC-14032', department: 'Cardiology & Electrophysiology' },
  { id: 'doc-2', name: 'Dr. Karthik Subramaniam', specialty: 'Pediatrics', room: 'Clinic 105', email: 'k.subramaniam@sanjeevani.com', phone: '+91 98765 43211', schedule: 'Tue, Thu (10 AM - 4 PM)', dutyDays: 'Tue, Thu', dutyHours: '10:00 AM – 04:00 PM', roundsTime: 'Pediatric ICU: 11:30 AM | General Ward: 02:30 PM', qualification: 'MBBS, DCH, MD', experience: '10 Years', registrationNo: 'KMC-21045', department: 'Pediatrics & Neonatology' },
  { id: 'doc-3', name: 'Dr. Meera Krishnan', specialty: 'Neurology', room: 'Clinic 412', email: 'm.krishnan@sanjeevani.com', phone: '+91 98765 43212', schedule: 'Mon, Tue, Thu (1 PM - 6 PM)', dutyDays: 'Mon, Tue, Thu', dutyHours: '01:00 PM – 06:00 PM', roundsTime: 'Neuro Ward: 02:00 PM | ICU Ward: 05:00 PM', qualification: 'MBBS, MD, DM (Neurology)', experience: '12 Years', registrationNo: 'KMC-18976', department: 'Neurology & Stroke Care' },
  { id: 'doc-4', name: 'Dr. Sandeep Nair', specialty: 'Orthopedics', room: 'Clinic 208', email: 's.nair@sanjeevani.com', phone: '+91 98765 43213', schedule: 'Wed, Fri (11 AM - 5 PM)', dutyDays: 'Wed, Fri', dutyHours: '11:00 AM – 05:00 PM', roundsTime: 'Orthopedic Ward: 12:00 PM | Trauma Care: 04:00 PM', qualification: 'MBBS, MS (Ortho)', experience: '9 Years', registrationNo: 'KMC-30021', department: 'Orthopedics & Trauma Surgery' },
  { id: 'doc-5', name: 'Dr. Vivek Pillai', specialty: 'General Medicine', room: 'Clinic 101', email: 'v.pillai@sanjeevani.com', phone: '+91 98765 43214', schedule: 'Daily (8 AM - 12 PM)', dutyDays: 'Mon – Sat', dutyHours: '08:00 AM – 12:00 PM', roundsTime: 'General Ward: 09:30 AM | Emergency Triage: 11:00 AM', qualification: 'MBBS, MD (Internal Medicine)', experience: '16 Years', registrationNo: 'KMC-10011', department: 'General Medicine & Primary Care' },
  { id: 'doc-6', name: 'Dr. Sarah Connor', specialty: 'Cardiology', room: 'Clinic 302', email: 's.connor@sanjeevani.com', phone: '+1 (555) 102-3004', schedule: 'Mon, Wed, Fri (9 AM - 2 PM)', dutyDays: 'Mon, Wed, Fri', dutyHours: '09:00 AM – 02:00 PM', roundsTime: 'Cardio Ward: 10:30 AM | ICU: 01:30 PM', qualification: 'MBBS, MD (Cardiology)', experience: '11 Years', registrationNo: 'KMC-29071', department: 'Cardiology & Interventional' }
];

// Prepopulated South Indian Patients data
const INITIAL_PATIENTS = [
  { id: 'pat-101', name: 'Madhavan Nair', age: 64, gender: 'Male', phone: '+91 91234 56780', email: 'madhavan.nair@email.com', address: 'Kowdiar, Thiruvananthapuram', bloodType: 'O+', qrCode: 'SANJEEVANI-PAT-101' },
  { id: 'pat-102', name: 'Sruthi Kurup', age: 29, gender: 'Female', phone: '+91 91234 56781', email: 'sruthi.kurup@email.com', address: 'Panampilly Nagar, Kochi', bloodType: 'A+', qrCode: 'SANJEEVANI-PAT-102' },
  { id: 'pat-103', name: 'Harikrishnan V', age: 34, gender: 'Male', phone: '+91 91234 56782', email: 'harikrishnan.v@email.com', address: 'Calicut Bypass, Kozhikode', bloodType: 'B+', qrCode: 'SANJEEVANI-PAT-103' }
];

// Prepopulated South Indian Appointments
const INITIAL_APPOINTMENTS = [
  { id: 'apt-1', patientName: 'Madhavan Nair', patientId: 'pat-101', doctorId: 'doc-1', doctorName: 'Dr. Anjali Menon', specialty: 'Cardiology', date: '2026-07-07', time: '10:00 AM', status: 'Confirmed', reason: 'Routine ECG checkup' },
  { id: 'apt-2', patientName: 'Sruthi Kurup', patientId: 'pat-102', doctorId: 'doc-2', doctorName: 'Dr. Karthik Subramaniam', specialty: 'Pediatrics', date: '2026-07-07', time: '11:30 AM', status: 'Confirmed', reason: 'Seasonal allergy follow-up' },
  { id: 'apt-3', patientName: 'Harikrishnan V', patientId: 'pat-103', doctorId: 'doc-4', doctorName: 'Dr. Sandeep Nair', specialty: 'Orthopedics', date: '2026-07-08', time: '02:15 PM', status: 'Pending', reason: 'Chronic knee joint pain' },
  
  // Past appointments for Madhavan Nair
  { id: 'apt-p1', patientName: 'Madhavan Nair', patientId: 'pat-101', doctorId: 'doc-1', doctorName: 'Dr. Anjali Menon', specialty: 'Cardiology', date: '2026-06-15', time: '09:30 AM', status: 'Completed', reason: 'Initial ECG and blood pressure checkup' },
  { id: 'apt-p2', patientName: 'Madhavan Nair', patientId: 'pat-101', doctorId: 'doc-5', doctorName: 'Dr. Vivek Pillai', specialty: 'General Medicine', date: '2026-05-10', time: '11:00 AM', status: 'Completed', reason: 'Annual executive physical health checkup' },

  // Past appointments for Sruthi Kurup
  { id: 'apt-p3', patientName: 'Sruthi Kurup', patientId: 'pat-102', doctorId: 'doc-5', doctorName: 'Dr. Vivek Pillai', specialty: 'General Medicine', date: '2026-06-01', time: '10:15 AM', status: 'Completed', reason: 'Mild throat infection & cough consultation' }
];

// Prepopulated South Indian Bills (in Rupees ₹)
const INITIAL_BILLING = [
  { id: 'inv-1001', patientId: 'pat-101', patientName: 'Madhavan Nair', date: '2026-07-04', description: 'Consultation & ECG diagnostics', amount: 1500.00, status: 'Paid' },
  { id: 'inv-1002', patientId: 'pat-102', patientName: 'Sruthi Kurup', date: '2026-07-05', description: 'Allergy Test & Antihistamines', amount: 850.00, status: 'Unpaid' },
  { id: 'inv-1003', patientId: 'pat-103', patientName: 'Harikrishnan V', date: '2026-07-06', description: 'X-Ray Knee & Orthopedic consultation', amount: 2200.00, status: 'Unpaid' }
];

// Prepopulated South Indian Prescriptions
const INITIAL_PRESCRIPTIONS = [
  { id: 'rx-201', patientId: 'pat-101', patientName: 'Madhavan Nair', doctorName: 'Dr. Anjali Menon', date: '2026-07-04', medications: [{ name: 'Paracetamol', dosage: '650mg', frequency: 'Once daily', duration: '5 days' }] },
  { id: 'rx-202', patientId: 'pat-102', patientName: 'Sruthi Kurup', doctorName: 'Dr. Karthik Subramaniam', date: '2026-07-05', medications: [{ name: 'Cetirizine', dosage: '10mg', frequency: 'At bedtime', duration: '7 days' }, { name: 'Paracetamol', dosage: '500mg', frequency: 'Twice daily', duration: '3 days' }] }
];

// Prepopulated Lab Reports
const INITIAL_LAB_REPORTS = [
  { id: 'lab-301', patientId: 'pat-101', patientName: 'Madhavan Nair', testName: 'Lipid Profile', doctorName: 'Dr. Anjali Menon', date: '2026-07-03', status: 'Completed', resultSummary: 'Total Cholesterol: 195 mg/dL (Normal < 200), HDL: 45 mg/dL, LDL: 120 mg/dL' },
  { id: 'lab-302', patientId: 'pat-102', patientName: 'Sruthi Kurup', testName: 'Allergy Test', doctorName: 'Dr. Karthik Subramaniam', date: '2026-07-05', status: 'Completed', resultSummary: 'Elevated response detected for grass pollen and dust mites.' },
  { id: 'lab-303', patientId: 'pat-103', patientName: 'Harikrishnan V', testName: 'Rheumatoid Factor', doctorName: 'Dr. Sandeep Nair', date: '2026-07-06', status: 'Pending', resultSummary: 'Analysis in progress.' }
];

// Prepopulated Beds Status
const INITIAL_BEDS = [
  { id: 'bed-icu-1', category: 'ICU', number: 'ICU-101', status: 'Occupied', patientName: 'Suresh Gopi' },
  { id: 'bed-icu-2', category: 'ICU', number: 'ICU-102', status: 'Available', patientName: '' },
  { id: 'bed-icu-3', category: 'ICU', number: 'ICU-103', status: 'Available', patientName: '' },
  { id: 'bed-gen-1', category: 'General Ward', number: 'GW-201', status: 'Occupied', patientName: 'Mammootty' },
  { id: 'bed-gen-2', category: 'General Ward', number: 'GW-202', status: 'Occupied', patientName: 'Mohanlal' },
  { id: 'bed-gen-3', category: 'General Ward', number: 'GW-203', status: 'Available', patientName: '' },
  { id: 'bed-gen-4', category: 'General Ward', number: 'GW-204', status: 'Available', patientName: '' },
  { id: 'bed-emg-1', category: 'Emergency Room', number: 'ER-301', status: 'Occupied', patientName: 'Dulquer Salmaan' },
  { id: 'bed-emg-2', category: 'Emergency Room', number: 'ER-302', status: 'Available', patientName: '' },
  { id: 'bed-ped-1', category: 'Pediatrics Ward', number: 'PW-401', status: 'Available', patientName: '' }
];

// Emergency Queue
const INITIAL_EMERGENCY_QUEUE = [
  { id: 'emg-q1', patientName: 'Amal Raj', age: 67, condition: 'Chest pain, dyspnea', triageLevel: 'Critical', arrivedTime: '19:02', status: 'Under Triage' },
  { id: 'emg-q2', patientName: 'Geetha Lakshmi', age: 45, condition: 'Deep laceration, bleeding', triageLevel: 'Urgent', arrivedTime: '19:08', status: 'Admitted' },
  { id: 'emg-q3', patientName: 'Rahul Raveendran', age: 26, condition: 'Mild concussion, dizzy', triageLevel: 'Non-urgent', arrivedTime: '19:10', status: 'Waiting' }
];

// Prepopulated Pharmacy Inventory with 26 Generic Medicines
const INITIAL_PHARMACY = [
  { id: 'med-1', name: 'Paracetamol 650mg', category: 'Analgesic', stock: 120, unit: 'Tablets', price: 15.00 },
  { id: 'med-2', name: 'Amoxicillin 500mg', category: 'Antibiotic', stock: 85, unit: 'Capsules', price: 45.00 },
  { id: 'med-3', name: 'Cetirizine 10mg', category: 'Antihistamine', stock: 250, unit: 'Tablets', price: 12.00 },
  { id: 'med-4', name: 'Ibuprofen 400mg', category: 'NSAID', stock: 140, unit: 'Tablets', price: 18.00 },
  { id: 'med-5', name: 'Pantoprazole 40mg', category: 'Antacid', stock: 180, unit: 'Tablets', price: 25.00 },
  { id: 'med-6', name: 'Metformin 500mg', category: 'Antidiabetic', stock: 300, unit: 'Tablets', price: 22.00 },
  { id: 'med-7', name: 'Atorvastatin 10mg', category: 'Cardiovascular', stock: 210, unit: 'Tablets', price: 38.00 },
  { id: 'med-8', name: 'Amlodipine 5mg', category: 'Cardiovascular', stock: 175, unit: 'Tablets', price: 16.00 },
  { id: 'med-9', name: 'Azithromycin 500mg', category: 'Antibiotic', stock: 90, unit: 'Tablets', price: 55.00 },
  { id: 'med-10', name: 'Omeprazole 20mg', category: 'Antacid', stock: 240, unit: 'Capsules', price: 20.00 },
  { id: 'med-11', name: 'Montelukast 10mg', category: 'Antiasthmatic', stock: 130, unit: 'Tablets', price: 34.00 },
  { id: 'med-12', name: 'Losartan 50mg', category: 'Cardiovascular', stock: 150, unit: 'Tablets', price: 28.00 },
  { id: 'med-13', name: 'Levothyroxine 75mcg', category: 'Thyroid', stock: 190, unit: 'Tablets', price: 19.00 },
  { id: 'med-14', name: 'Vitamin D3 60K', category: 'Supplements', stock: 280, unit: 'Capsules', price: 42.00 },
  { id: 'med-15', name: 'Ranitidine 150mg', category: 'Antacid', stock: 160, unit: 'Tablets', price: 10.00 },
  { id: 'med-16', name: 'Clopidogrel 75mg', category: 'Antiplatelet', stock: 145, unit: 'Tablets', price: 31.00 },
  { id: 'med-17', name: 'Salbutamol Inhaler', category: 'Bronchodilator', stock: 65, unit: 'Inhalers', price: 110.00 },
  { id: 'med-18', name: 'Calcium Carbonate', category: 'Supplements', stock: 320, unit: 'Tablets', price: 14.00 },
  { id: 'med-19', name: 'Diclofenac 50mg', category: 'NSAID', stock: 195, unit: 'Tablets', price: 17.00 },
  { id: 'med-20', name: 'Multivitamin capsules', category: 'Supplements', stock: 400, unit: 'Capsules', price: 30.00 },
  { id: 'med-21', name: 'Ondansetron 4mg', category: 'Antiemetic', stock: 200, unit: 'Tablets', price: 18.00 },
  { id: 'med-22', name: 'Domperidone 10mg', category: 'Antiemetic', stock: 180, unit: 'Tablets', price: 15.00 },
  { id: 'med-23', name: 'Azelnidipine 8mg', category: 'Cardiovascular', stock: 100, unit: 'Tablets', price: 45.00 },
  { id: 'med-24', name: 'Telmisartan 40mg', category: 'Cardiovascular', stock: 160, unit: 'Tablets', price: 24.00 },
  { id: 'med-25', name: 'Glimepiride 2mg', category: 'Antidiabetic', stock: 220, unit: 'Tablets', price: 20.00 },
  { id: 'med-26', name: 'Gliclazide 80mg', category: 'Antidiabetic', stock: 140, unit: 'Tablets', price: 27.00 }
];

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem('patients');
    return saved ? JSON.parse(saved) : INITIAL_PATIENTS;
  });

  const [doctors, setDoctors] = useState(() => {
    const saved = localStorage.getItem('doctors');
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [billing, setBilling] = useState(() => {
    const saved = localStorage.getItem('billing');
    return saved ? JSON.parse(saved) : INITIAL_BILLING;
  });

  const [prescriptions, setPrescriptions] = useState(() => {
    const saved = localStorage.getItem('prescriptions');
    return saved ? JSON.parse(saved) : INITIAL_PRESCRIPTIONS;
  });

  const [labReports, setLabReports] = useState(() => {
    const saved = localStorage.getItem('labReports');
    return saved ? JSON.parse(saved) : INITIAL_LAB_REPORTS;
  });

  const [beds, setBeds] = useState(() => {
    const saved = localStorage.getItem('beds');
    return saved ? JSON.parse(saved) : INITIAL_BEDS;
  });

  const [emergencyQueue, setEmergencyQueue] = useState(() => {
    const saved = localStorage.getItem('emergencyQueue');
    return saved ? JSON.parse(saved) : INITIAL_EMERGENCY_QUEUE;
  });

  const [pharmacy, setPharmacy] = useState(() => {
    const saved = localStorage.getItem('pharmacy');
    return saved ? JSON.parse(saved) : INITIAL_PHARMACY;
  });

  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Welcome to Sanjeevani Care Portal.', type: 'info', time: 'Just now' },
    { id: 2, message: 'Emergency triage: 1 Critical patient waiting.', type: 'danger', time: '10m ago' }
  ]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('billing', JSON.stringify(billing));
  }, [billing]);

  useEffect(() => {
    localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
  }, [prescriptions]);

  useEffect(() => {
    localStorage.setItem('labReports', JSON.stringify(labReports));
  }, [labReports]);

  useEffect(() => {
    localStorage.setItem('beds', JSON.stringify(beds));
  }, [beds]);

  useEffect(() => {
    localStorage.setItem('emergencyQueue', JSON.stringify(emergencyQueue));
  }, [emergencyQueue]);

  useEffect(() => {
    localStorage.setItem('pharmacy', JSON.stringify(pharmacy));
  }, [pharmacy]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const login = (email, password, role, displayName = '') => {
    let mockUser = { email, role };
    if (role === 'Admin') {
      mockUser.name = 'Administrator';
      mockUser.id = 'admin-1';
    } else if (role === 'Doctor') {
      const matchDoc = doctors.find(d => d.email.toLowerCase() === email.toLowerCase()) || doctors[0];
      mockUser.name = matchDoc.name;
      mockUser.id = matchDoc.id;
      mockUser.specialty = matchDoc.specialty;
      mockUser.room = matchDoc.room;
      mockUser.schedule = matchDoc.schedule;
      mockUser.email = matchDoc.email;
      mockUser.phone = matchDoc.phone;
      mockUser.dutyDays = matchDoc.dutyDays;
      mockUser.dutyHours = matchDoc.dutyHours;
      mockUser.roundsTime = matchDoc.roundsTime;
      mockUser.qualification = matchDoc.qualification;
      mockUser.experience = matchDoc.experience;
      mockUser.registrationNo = matchDoc.registrationNo;
      mockUser.department = matchDoc.department;
    } else if (role === 'Receptionist') {
      mockUser.name = 'Receptionist Sarah';
      mockUser.id = 'rec-1';
    } else {
      // Patient: match by email first
      const matchPat = patients.find(p => p.email.toLowerCase() === email.toLowerCase());
      if (matchPat) {
        // Known patient — use their registered profile
        mockUser.name = matchPat.name;
        mockUser.id = matchPat.id;
        mockUser.bloodType = matchPat.bloodType;
        mockUser.qrCode = matchPat.qrCode;
        mockUser.age = matchPat.age;
        mockUser.phone = matchPat.phone;
        mockUser.address = matchPat.address;
        mockUser.gender = matchPat.gender;
      } else {
        // New / unregistered patient — use their provided name
        const newId = `pat-${Date.now()}`;
        const nameToUse = displayName.trim() ||
          email.split('@')[0].replace(/[._\-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        mockUser.name = nameToUse;
        mockUser.id = newId;
        mockUser.bloodType = '—';
        mockUser.qrCode = `SANJEEVANI-${newId.toUpperCase()}`;
        mockUser.isNewPatient = true;
      }
    }
    setUser(mockUser);
    addNotification(`Logged in successfully as ${mockUser.name} (${role})`, 'success');
    return true;
  };

  const logout = () => {
    addNotification('Logged out of Sanjeevani Care portal.', 'info');
    setUser(null);
  };

  const addNotification = (message, type = 'info') => {
    const newNotif = {
      id: Date.now(),
      message,
      type,
      time: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 9)]);
  };

  const registerPatient = (patientData) => {
    const newId = `pat-${patients.length + 104}`;
    const newPatient = {
      id: newId,
      ...patientData,
      qrCode: `SANJEEVANI-${newId.toUpperCase()}`
    };
    setPatients(prev => [newPatient, ...prev]);
    addNotification(`New Patient registered: ${patientData.name}`, 'success');
    return newPatient;
  };

  const bookAppointment = (aptData) => {
    const newApt = {
      id: `apt-${appointments.length + 4}`,
      status: 'Confirmed',
      ...aptData
    };
    setAppointments(prev => [newApt, ...prev]);
    addNotification(`Appointment booked with ${aptData.doctorName} for ${aptData.date}`, 'success');
  };

  const addPrescription = (prescriptionData) => {
    const newRx = {
      id: `rx-${prescriptions.length + 203}`,
      date: new Date().toISOString().split('T')[0],
      ...prescriptionData
    };
    setPrescriptions(prev => [newRx, ...prev]);
    addNotification(`Prescription issued to ${prescriptionData.patientName}`, 'success');
  };

  const updateInvoiceStatus = (invoiceId, status) => {
    setBilling(prev =>
      prev.map(inv => (inv.id === invoiceId ? { ...inv, status } : inv))
    );
    addNotification(`Invoice ${invoiceId} updated to ${status}`, 'success');
  };

  const addBilling = (billData) => {
    const newBill = {
      id: `inv-${Date.now().toString().slice(-5)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Unpaid',
      ...billData
    };
    setBilling(prev => [newBill, ...prev]);
    addNotification(`Invoice issued for ${billData.patientName}: ₹${billData.amount}`, 'success');
    return newBill;
  };

  const addEmergencyPatient = (data) => {
    const newPatient = {
      id: `emg-q${emergencyQueue.length + 4}`,
      arrivedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Waiting',
      ...data
    };
    setEmergencyQueue(prev => [newPatient, ...prev]);
    addNotification(`Critical Triage Registered: ${data.patientName} (${data.triageLevel})`, 'danger');
  };

  const updateEmergencyStatus = (patientId, status) => {
    setEmergencyQueue(prev =>
      prev.map(pat => (pat.id === patientId ? { ...pat, status } : pat))
    );
    addNotification(`Emergency patient status updated to ${status}`, 'info');
  };

  const toggleBedStatus = (bedId, patientName = '') => {
    setBeds(prev =>
      prev.map(bed => {
        if (bed.id === bedId) {
          const isOccupied = bed.status === 'Occupied';
          return {
            ...bed,
            status: isOccupied ? 'Available' : 'Occupied',
            patientName: isOccupied ? '' : (patientName || 'Emergency Admit')
          };
        }
        return bed;
      })
    );
    addNotification(`Bed allocation status modified.`, 'info');
  };

  const addDoctor = (docData) => {
    const newDoc = {
      id: `doc-${doctors.length + 1}`,
      ...docData
    };
    setDoctors(prev => [...prev, newDoc]);
    addNotification(`New specialist added: ${docData.name}`, 'success');
  };

  const updatePharmacyStock = (medId, quantity) => {
    setPharmacy(prev =>
      prev.map(med => (med.id === medId ? { ...med, stock: Math.max(0, med.stock + quantity) } : med))
    );
    addNotification('Pharmacy inventory stock levels adjusted.', 'info');
  };

  const updateLabReportStatus = (reportId, status) => {
    setLabReports(prev =>
      prev.map(rep => (rep.id === reportId ? { ...rep, status, reviewedAt: new Date().toLocaleDateString('en-IN') } : rep))
    );
    addNotification(`Lab report ${reportId} marked as ${status}.`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        setUser,
        login,
        logout,
        patients,
        doctors,
        appointments,
        billing,
        prescriptions,
        labReports,
        beds,
        emergencyQueue,
        notifications,
        pharmacy,
        addNotification,
        registerPatient,
        bookAppointment,
        addPrescription,
        updateInvoiceStatus,
        addBilling,
        addEmergencyPatient,
        updateEmergencyStatus,
        toggleBedStatus,
        addDoctor,
        updatePharmacyStock,
        updateLabReportStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
