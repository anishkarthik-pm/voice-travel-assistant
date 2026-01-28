import POIs from '../data/ooty_pois.json';
import WeatherData from '../data/weather.json';

// Tool 1: POI Search
export const searchPOIs = (interests = []) => {
    console.log("Tool Call: POI_Search", { interests });

    if (!interests.length) return POIs;

    // Simple keyword matching
    const ranked = POIs.map(poi => {
        let score = 0;
        const text = (poi.tags.join(' ') + ' ' + poi.type + ' ' + poi.description).toLowerCase();

        interests.forEach(interest => {
            if (text.includes(interest.toLowerCase())) score += 2;
        });

        return { ...poi, score };
    }).filter(p => p.score > 0).sort((a, b) => b.score - a.score);

    return ranked.length > 0 ? ranked : POIs.slice(0, 5); // Fallback to top 5
};

// Tool 2: Itinerary Builder
export const generateItinerary = (dates, interests, pace = 'moderate') => {
    console.log("Tool Call: Itinerary_Builder", { dates, interests, pace });

    const relevantPOIs = searchPOIs(interests);
    const days = parseInt(dates) || 1; // Simplistic date parsing (assumes number of days)

    const itinerary = [];
    const visited = new Set();

    for (let i = 1; i <= days; i++) {
        const dayPlan = {
            day: i,
            blocks: {
                morning: null,
                afternoon: null,
                evening: null
            }
        };

        // Greedy slot filling
        // Morning: Nature/Viewpoints
        const morningChoice = relevantPOIs.find(p =>
            !visited.has(p.id) && (p.best_time === 'Morning' || p.best_time === 'Day')
        );
        if (morningChoice) {
            dayPlan.blocks.morning = morningChoice;
            visited.add(morningChoice.id);
        }

        // Afternoon: Heritage/Gardens
        const afternoonChoice = relevantPOIs.find(p =>
            !visited.has(p.id) && (p.best_time === 'Afternoon' || p.type === 'Heritage' || p.type === 'Activity')
        );
        if (afternoonChoice) {
            dayPlan.blocks.afternoon = afternoonChoice;
            visited.add(afternoonChoice.id);
        }

        // Evening: Lake/Relax
        const eveningChoice = relevantPOIs.find(p =>
            !visited.has(p.id) && (p.best_time === 'Evening' || p.tags.includes('sunset') || p.tags.includes('lake'))
        );
        if (eveningChoice) {
            dayPlan.blocks.evening = eveningChoice;
            visited.add(eveningChoice.id);
        }

        itinerary.push(dayPlan);
    }

    return itinerary;
};

// Tool 3: Explanation (RAG Simulation)
export const getExplanation = (poiName) => {
    const poi = POIs.find(p => p.name.toLowerCase().includes(poiName.toLowerCase()));
    if (!poi) return "I don't have specific data on that, but Ooty is generally great for nature lovers.";

    return `I recommend ${poi.name} because it matches your interest in ${poi.type}. It takes about ${poi.duration_hours} hours and fits well in the ${poi.best_time}.`;
};

// Tool 4: Weather Check
export const checkWeather = (city = 'Ooty') => {
    const data = WeatherData[city];
    if (!data) return "I don't have weather info for that city.";
    return `Currently in ${city}, it's ${data.current.temp}°C and ${data.current.condition}. Forecast for Day 1 is ${data.forecast[0].condition}.`;
};
