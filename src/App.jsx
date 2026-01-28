import { useState } from 'react'
import VoiceInterface from './components/VoiceInterface'
import ChatWindow from './components/ChatWindow'
import ItineraryDisplay from './components/ItineraryDisplay'
import { TravelAgent } from './agent/travelAgent'
import { useSpeech } from './hooks/useSpeech'
import './App.css'

// Singleton agent instance (outside component to persist state across renders easily for this demo)
const agent = new TravelAgent();

function App() {
  const [messages, setMessages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const { speak } = useSpeech();

  const handleVoiceInput = async (text) => {
    // 1. Add User Message
    const newMsg = { role: 'user', text };
    setMessages(prev => [...prev, newMsg]);
    setIsProcessing(true);

    // 2. Process with Agent
    // Small delay to simulate "thinking"
    setTimeout(() => {
      const result = agent.process(text);

      // 3. Handle Agent Response
      const agentMsg = { role: 'assistant', text: result.text };
      setMessages(prev => [...prev, agentMsg]);

      // Speak the response
      speak(result.text);

      // Handle Actions (like updating the Itinerary view)
      if (result.action === 'UPDATE_ITINERARY') {
        setItinerary(result.data);
      } else if (result.action === 'RESET') {
        setItinerary(null);
      }

      setIsProcessing(false);
    }, 800);
  };

  return (
    <div className="app-container">
      <header className="main-header glass-panel">
        <div className="container flex-center" style={{ justifyContent: 'space-between', padding: '1rem' }}>
          <h1 className="logo-text">Aero<span style={{ color: 'var(--accent-primary)' }}>Voice</span></h1>
          <div className="status-indicator">
            <span className="dot"></span> {itinerary ? 'Trip Generated' : 'Planning Mode'}
          </div>
        </div>
      </header>

      <main className="main-content container flex-center" style={{ flexDirection: 'column' }}>
        <div className="hero-section" style={{ marginBottom: 'var(--spacing-md)', display: messages.length > 0 ? 'none' : 'block' }}>
          <h2>Where would you like to go?</h2>
          <p>Try saying "Plan a 2 day trip to Ooty"</p>
        </div>

        <div className="split-view" style={{ display: 'flex', width: '100%', gap: '1rem', height: '65vh' }}>
          <ChatWindow messages={messages} />
          {itinerary && <ItineraryDisplay itinerary={itinerary} />}
        </div>

        <VoiceInterface
          onInput={handleVoiceInput}
          isProcessing={isProcessing}
        />
      </main>

      <style>{`
        .app-container {
          min-height: 100vh;
          background: radial-gradient(circle at top right, var(--bg-secondary), var(--bg-primary));
        }
        .main-header {
          position: sticky;
          top: var(--spacing-sm);
          margin: var(--spacing-sm);
          z-index: 100;
        }
        .logo-text {
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        .status-indicator {
          font-size: 0.875rem;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .dot {
          width: 8px;
          height: 8px;
          background: var(--success);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--success);
        }
        .hero-section {
          text-align: center;
          margin-top: var(--spacing-xl);
          animation: fadeIn 0.8s ease-out;
        }
        .hero-section h2 {
          font-size: 3rem;
          margin-bottom: var(--spacing-sm);
          background: linear-gradient(to right, var(--text-primary), var(--text-accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  )
}

export default App
