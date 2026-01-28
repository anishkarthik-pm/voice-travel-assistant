import React, { useEffect } from 'react';
import { useSpeech } from '../hooks/useSpeech';
import './VoiceInterface.css';

const VoiceInterface = ({ onInput, isProcessing }) => {
    const { isListening, transcript, startListening, stopListening, recognitionError } = useSpeech();

    // Pass final transcript to parent when listening stops
    useEffect(() => {
        if (!isListening && transcript.trim()) {
            onInput(transcript);
        }
    }, [isListening, transcript, onInput]);

    return (
        <div className="voice-interface-container glass-panel">
            <div className="mic-wrapper">
                <button
                    className={`mic-button ${isListening ? 'listening' : ''} ${isProcessing ? 'processing' : ''}`}
                    onClick={isListening ? stopListening : startListening}
                    disabled={isProcessing}
                >
                    {isProcessing ? (
                        <div className="spinner"></div> // Simple spinner placeholder
                    ) : (
                        <svg viewBox="0 0 24 24" fill="currentColor" className="mic-icon">
                            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.66 9 5v6c0 1.66 1.34 3 3 3z" />
                            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                        </svg>
                    )}
                </button>
                {isListening && <div className="pulse-ring"></div>}
            </div>

            <div className="status-text">
                {isListening ? (
                    <span className="listening-text">Listening...<br /><span className="live-transcript">{transcript}</span></span>
                ) : isProcessing ? (
                    <span className="processing-text">Thinking...</span>
                ) : (
                    <span className="idle-text">Tap to speak</span>
                )}
            </div>

            {recognitionError && <div className="error-text">Error: {recognitionError}</div>}
        </div>
    );
};

export default VoiceInterface;
