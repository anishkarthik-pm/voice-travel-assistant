import React from 'react';
import './ItineraryDisplay.css';

const ItineraryDisplay = ({ itinerary }) => {
    if (!itinerary) return null;

    return (
        <div className="itinerary-container no-scrollbar">
            {itinerary.map((day, index) => (
                <div key={index} className="day-card glass-panel animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <h3 className="day-header">Day {day.day}</h3>

                    <div className="timeline">
                        {day.blocks.morning && (
                            <TimelineItem
                                time="Morning"
                                poi={day.blocks.morning}
                                icon="🌅"
                            />
                        )}
                        {day.blocks.afternoon && (
                            <TimelineItem
                                time="Afternoon"
                                poi={day.blocks.afternoon}
                                icon="☀️"
                            />
                        )}
                        {day.blocks.evening && (
                            <TimelineItem
                                time="Evening"
                                poi={day.blocks.evening}
                                icon="🌙"
                            />
                        )}
                        {!day.blocks.morning && !day.blocks.afternoon && !day.blocks.evening && (
                            <div className="empty-day-msg">Free day for exploration!</div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

const TimelineItem = ({ time, poi, icon }) => (
    <div className="timeline-item">
        <div className="time-col">
            <span className="time-icon">{icon}</span>
            <span className="time-label">{time}</span>
        </div>
        <div className="poi-content">
            <h4 className="poi-name">{poi.name}</h4>
            <p className="poi-desc">{poi.description}</p>
            <div className="poi-meta">
                <span className="tag">{poi.type}</span>
                <span className="duration">⏱️ {poi.duration_hours}h</span>
            </div>
        </div>
    </div>
);

export default ItineraryDisplay;
