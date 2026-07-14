import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

export default function Chatbot() {
  const { beds, emergencyQueue, addEmergencyPatient } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello! I am Sanjeevani Care\'s AI Health Assistant. How can I help you today? You can ask me about bed availability, check emergency queue wait times, or describe symptoms for triage guidance.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    const query = inputValue.toLowerCase();
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      let replyText = '';

      if (query.includes('bed') || query.includes('room') || query.includes('icu')) {
        const availableBeds = beds.filter(b => b.status === 'Available');
        const icuBeds = availableBeds.filter(b => b.category === 'ICU').length;
        const generalBeds = availableBeds.filter(b => b.category === 'General Ward').length;
        replyText = `Based on live data, Sanjeevani Care currently has ${availableBeds.length} vacant beds: ${icuBeds} in ICU, ${generalBeds} in the General Ward, and the rest in Special Wards. You can request admission through a doctor or reception desk.`;
      } 
      else if (query.includes('emergency') || query.includes('queue') || query.includes('wait') || query.includes('triage')) {
        const waitingPatients = emergencyQueue.filter(p => p.status === 'Waiting' || p.status === 'Under Triage');
        const criticalCount = waitingPatients.filter(p => p.triageLevel === 'Critical').length;
        replyText = `Our Emergency Room queue currently has ${waitingPatients.length} active patients under evaluation. There are ${criticalCount} critical triages. Estimated triage wait time is 12 minutes for urgent cases, while non-urgent is roughly 45 minutes.`;
      } 
      else if (query.includes('chest pain') || query.includes('breathing') || query.includes('breath') || query.includes('stroke') || query.includes('heart attack')) {
        replyText = `⚠️ EMERGENCY WARNING: Your symptoms suggest a potential acute medical crisis. Please call 112 immediately or visit our nearest 24/7 ER. I am adding a temporary anonymous record to our Triage Queue to alert the nursing staff.`;
        // Proactively add to emergency queue
        addEmergencyPatient({
          patientName: 'Anonymous Symptom Alert',
          age: 40,
          condition: 'AI Reported Chest Pain/Dyspnea',
          triageLevel: 'Critical'
        });
      } 
      else if (query.includes('book') || query.includes('appointment') || query.includes('schedule') || query.includes('doctor')) {
        replyText = `To schedule a visit with one of our specialists, please log into your Patient Portal account, navigate to "Book Appointment", choose your doctor, date, and preferred time slot. Alternatively, our receptionists can assist at +91 98765 43210.`;
      } 
      else if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('greet')) {
        replyText = `Greetings! How can I assist you with your Sanjeevani Care healthcare journey today? Ask me about beds, appointments, or emergency wait times.`;
      } 
      else {
        replyText = `Thank you for reaching out. As an AI health assistant, I can check bed occupancy, triage queues, or help with appointment instructions. For specific diagnoses, please speak with your doctor or book a consultation via our portal.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div style={styles.container}>
      {/* Floating launcher */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          style={styles.launcher} 
          className="animate-heartbeat"
          title="AI Health Assistant"
        >
          <MessageSquare size={24} color="#FFFFFF" />
          <span style={styles.launcherText}>AI Assistant</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div style={styles.chatWindow} className="glass-card animate-slide-up">
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.headerTitle}>
              <Bot size={20} color="var(--secondary)" />
              <div>
                <h4 style={styles.titleText}>Sanjeevani AI</h4>
                <span style={styles.subtitleText}>Health Concierge • Online</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={styles.closeBtn}>
              <X size={16} color="var(--text-muted)" />
            </button>
          </div>

          {/* Messages list */}
          <div style={styles.messageList}>
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div 
                  key={msg.id} 
                  style={{
                    ...styles.messageRow,
                    justifyContent: isBot ? 'flex-start' : 'flex-end'
                  }}
                >
                  {isBot && (
                    <div style={styles.botIcon}>
                      <Bot size={12} color="#FFFFFF" />
                    </div>
                  )}
                  <div 
                    style={{
                      ...styles.bubble,
                      background: isBot ? 'rgba(15, 76, 129, 0.08)' : 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                      color: isBot ? 'var(--text-main)' : '#FFFFFF',
                      borderRadius: isBot ? '0px 14px 14px 14px' : '14px 14px 0px 14px',
                      border: isBot ? '1px solid var(--border)' : 'none'
                    }}
                  >
                    <p style={styles.bubbleText}>{msg.text}</p>
                    <span 
                      style={{
                        ...styles.timeText,
                        color: isBot ? 'var(--text-muted)' : 'rgba(255, 255, 255, 0.7)'
                      }}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              );
            })}
            
            {/* Typing status */}
            {isTyping && (
              <div style={styles.messageRow}>
                <div style={styles.botIcon}>
                  <Bot size={12} color="#FFFFFF" />
                </div>
                <div style={{ ...styles.bubble, background: 'rgba(15, 76, 129, 0.05)', borderRadius: '0px 14px 14px 14px', border: '1px solid var(--border)' }}>
                  <div style={styles.typingContainer}>
                    <span style={styles.typingDot} className="dot-1" />
                    <span style={styles.typingDot} className="dot-2" />
                    <span style={styles.typingDot} className="dot-3" />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form Input */}
          <form onSubmit={handleSend} style={styles.inputForm}>
            <input
              type="text"
              placeholder="Ask about beds, emergency queue, symptoms..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              style={styles.chatInput}
            />
            <button type="submit" style={styles.sendBtn}>
              <Send size={16} color="#FFFFFF" />
            </button>
          </form>
        </div>
      )}

      {/* Micro typing animation dots style injected locally */}
      <style>{`
        .dot-1 { animation: typingDot 1.4s infinite; animation-delay: 0s; }
        .dot-2 { animation: typingDot 1.4s infinite; animation-delay: 0.2s; }
        .dot-3 { animation: typingDot 1.4s infinite; animation-delay: 0.4s; }
        @keyframes typingDot {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: 9999
  },
  launcher: {
    backgroundColor: 'var(--primary)',
    border: 'none',
    borderRadius: '30px',
    padding: '12px 24px',
    boxShadow: '0 8px 24px rgba(15, 76, 129, 0.3)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.3s'
  },
  launcherText: {
    color: '#FFFFFF',
    fontWeight: 700,
    fontFamily: 'var(--font-header)',
    fontSize: '0.9rem'
  },
  chatWindow: {
    width: '360px',
    height: '480px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    padding: 0
  },
  header: {
    padding: '16px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(15, 76, 129, 0.03)'
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  titleText: {
    fontFamily: 'var(--font-header)',
    fontSize: '0.95rem',
    fontWeight: 700,
    color: 'var(--text-main)'
  },
  subtitleText: {
    fontSize: '0.7rem',
    color: 'var(--accent)',
    fontWeight: 600,
    display: 'block'
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '4px'
  },
  messageList: {
    flex: 1,
    padding: '16px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    background: 'rgba(248, 250, 252, 0.2)'
  },
  messageRow: {
    display: 'flex',
    gap: '8px',
    alignItems: 'flex-end',
    maxWidth: '85%'
  },
  botIcon: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: 'var(--secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  bubble: {
    padding: '10px 14px',
    position: 'relative'
  },
  bubbleText: {
    fontSize: '0.82rem',
    lineHeight: '1.4'
  },
  timeText: {
    fontSize: '0.65rem',
    display: 'block',
    textAlign: 'right',
    marginTop: '4px'
  },
  typingContainer: {
    display: 'flex',
    gap: '3px',
    alignItems: 'center',
    padding: '4px 8px'
  },
  typingDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: 'var(--text-muted)'
  },
  inputForm: {
    padding: '12px',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    gap: '8px',
    background: 'var(--bg-card)'
  },
  chatInput: {
    flex: 1,
    padding: '10px 14px',
    borderRadius: '20px',
    border: '1px solid var(--border)',
    backgroundColor: 'var(--background)',
    color: 'var(--text-main)',
    fontSize: '0.82rem',
    outline: 'none'
  },
  sendBtn: {
    backgroundColor: 'var(--primary)',
    border: 'none',
    borderRadius: '50%',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    transition: 'all 0.2s',
    '&:hover': {
      filter: 'brightness(1.1)'
    }
  }
};
