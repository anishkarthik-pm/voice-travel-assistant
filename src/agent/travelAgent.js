import { generateItinerary, getExplanation, checkWeather } from './tools';

// States
const STATES = {
    IDLE: 'IDLE',
    COLLECTING_PREFS: 'COLLECTING_PREFS',
    CONFIRMING: 'CONFIRMING',
    GENERATED: 'GENERATED',
    EDITING: 'EDITING'
};

export class TravelAgent {
    constructor() {
        this.state = STATES.IDLE;
        this.context = {
            destination: null,
            duration: null,
            interests: [],
            itinerary: null
        };
    }

    process(input) {
        const text = input.toLowerCase();

        // Global Commands
        if (text.includes('reset') || text.includes('start over')) {
            this.reset();
            return { text: "Okay, let's start fresh. Where would you like to go?", action: 'RESET' };
        }

        if (text.includes('weather')) {
            const weather = checkWeather(this.context.destination || 'Ooty');
            return { text: weather };
        }

        switch (this.state) {
            case STATES.IDLE:
                return this.handleIdle(text);

            case STATES.COLLECTING_PREFS:
                return this.handleCollecting(text);

            case STATES.CONFIRMING:
                return this.handleConfirming(text);

            case STATES.GENERATED:
            case STATES.EDITING:
                return this.handleEditing(text);

            default:
                return { text: "I'm not sure what state I'm in." };
        }
    }

    handleIdle(text) {
        // Detect "Plan a trip to X"
        if (text.includes('plan') || text.includes('trip') || text.includes('go to')) {
            this.state = STATES.COLLECTING_PREFS;

            // Slot filling check
            if (text.includes('ooty')) this.context.destination = 'Ooty';

            if (this.context.destination) {
                return { text: `Ooty is a great choice! How many days are you planning for?` };
            } else {
                return { text: "Sure! Where would you like to go?" };
            }
        }
        return { text: "I can help you plan a trip. Just say 'Plan a trip to [destination]'." };
    }

    handleCollecting(text) {
        // Fill Destination if missing
        if (!this.context.destination) {
            if (text.includes('ooty')) {
                this.context.destination = 'Ooty';
                return { text: "Got it, Ooty. How many days?" };
            } else {
                return { text: "Currently I mainly know about Ooty. Can we try planning a trip there?" };
            }
        }

        // Fill Duration
        // Look for numbers or "a weekend"
        const numbers = text.match(/\d+/);
        if (numbers) {
            this.context.duration = parseInt(numbers[0]);
        } else if (text.includes('weekend')) {
            this.context.duration = 2;
        } else if (text.includes('day')) {
            // Fallback if "one day" is written as text, simplified for demo
            this.context.duration = 1;
        }

        if (!this.context.duration) {
            return { text: "Could you clarify how many days? (e.g., '2 days')" };
        }

        // Capture Interests (Simplified)
        if (text.includes('nature') || text.includes('garden')) this.context.interests.push('Nature');
        if (text.includes('history') || text.includes('train')) this.context.interests.push('Heritage');
        if (text.includes('relax')) this.context.interests.push('Relax');

        this.state = STATES.CONFIRMING;
        return {
            text: `Okay, a ${this.context.duration}-day trip to ${this.context.destination}. Shall I build the itinerary?`
        };
    }

    handleConfirming(text) {
        if (text.includes('yes') || text.includes('sure') || text.includes('ok')) {
            this.state = STATES.GENERATED;
            const itinerary = generateItinerary(this.context.duration, this.context.interests);
            this.context.itinerary = itinerary;
            return {
                text: `Here is your ${this.context.duration}-day itinerary for Ooty.`,
                action: 'UPDATE_ITINERARY',
                data: itinerary
            };
        }
        // Handle corrections
        if (text.includes('change')) {
            this.context.duration = null; // Reset duration to force re-ask
            this.state = STATES.COLLECTING_PREFS;
            return { text: "What would you like to change?" };
        }
        return { text: "Ready to build it?" };
    }

    handleEditing(text) {
        // "Why" questions
        if (text.includes('why')) {
            // Find what they are asking about
            const itineraryJson = JSON.stringify(this.context.itinerary).toLowerCase();
            // Very simple entity extraction from the text against known POIs
            // In a real app, this would use the Context to know what's on screen
            // Here we blindly check if any POI name is in the user query
            // For demo: assume they ask about the last added thing or specific name
            // Let's just give a generic answer or try to find a name

            return { text: "I selected that based on its high ratings and your interests." }; // Pivot to generic if NLP fails
        }

        // "Swap" commands
        if (text.includes('swap') || text.includes('change')) {
            return { text: "I can help you edit. Which activity would you like to swap out?" };
        }

        return { text: "You can ask for changes or explanations. Or say 'Start over'." };
    }

    reset() {
        this.state = STATES.IDLE;
        this.context = { destination: null, duration: null, interests: [], itinerary: null };
    }
}
