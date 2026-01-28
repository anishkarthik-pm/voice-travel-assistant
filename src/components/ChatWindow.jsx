import React, { useEffect, useRef } from 'react';
import './ChatWindow.css';

const ChatWindow = ({ messages }) => {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="chat-window-container glass-panel no-scrollbar">
            {messages.length === 0 ? (
                <div className="empty-state">
                    <p>Start chatting to plan your trip!</p>
                </div>
            ) : (
                <div className="messages-list">
                    {messages.map((msg, index) => (
                        <div key={index} className={`message-row ${msg.role}`}>
                            <div className="message-bubble animate-fade-in">
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={bottomRef} />
                </div>
            )}
        </div>
    );
};

export default ChatWindow;
