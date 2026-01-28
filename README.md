# AeroVoice - Voice-First Travel Planning Assistant

AeroVoice is a sophisticated, voice-driven web application designed to act as a personal travel agent. It demonstrates a "Voice First" UX where users can speak naturally to plan trips, inquire about weather, and receive grounded, data-backed itineraries.

## 🚀 Features

*   **Voice Interface**: Real-time Speech-to-Text and Text-to-Speech interactions using browser-native APIs.
*   **Travel Agent Logic**: A custom state machine that handles Preference Collection, Itinerary Generation, and Refinement.
*   **Smart Itineraries**: Generates 1-3 day plans for **Ooty** (demo dataset) with Morning/Afternoon/Evening splits.
*   **Weather Integration**: Context-aware weather checking.
*   **Modern UI**: Glassmorphism design system inspired by premium travel experiences.

---

## 🛠 Prerequisites

Before running the project locally, ensure you have the following installed:

1.  **Node.js**: Version 18.0.0 or higher is recommended.
    *   [Download Node.js](https://nodejs.org/)
2.  **npm**: Comes bundled with Node.js.
3.  **Modern Browser**:
    *   **Recommended**: Google Chrome, Microsoft Edge, or Safari.
    *   *Note*: The project uses the **Web Speech API**. Firefox support for the Speech Recognition API is currently limited without configuration flags.

---

## 📥 Installation

Follow these steps to set up the project locally:

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/anishkarthik/voice-travel-assistant.git
    cd voice-travel-assistant
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```
    This will install React, Vite, and development tools.

---

## 🏃‍♂️ Running Locally

1.  **Start the Development Server**
    ```bash
    npm run dev
    ```

2.  **Open the Application**
    *   The terminal will show a local URL, typically: `http://localhost:5173`
    *   Open this link in your browser.
    *   **Grant Microphone Permissions**: When you first click the microphone icon, the browser will ask for permission to use your microphone. Click **Allow**.

---

## 🔑 Integrations & API Keys

### 1. Web Speech API (Core)
*   **Status**: **Active**
*   **Keys Required**: **None**.
*   **Details**: The app uses the native `window.SpeechRecognition` and `window.speechSynthesis` APIs provided by the browser. This is free and privacy-focused as it runs locally or via the browser's native engine.

### 2. Mock Data (Ooty POIs & Weather)
*   **Status**: **Active**
*   **Keys Required**: **None**.
*   **Details**:
    *   **POIs**: The "database" is a local JSON file (`src/data/ooty_pois.json`). No external database connection is needed.
    *   **Weather**: Simulated via `src/data/weather.json`.

### 3. Future Integrations (Optional)
If you wish to extend this project with real AI (e.g., OpenAI/Gemini) or live weather data:

1.  **Create an Environment File**:
    Create a `.env` file in the root directory:
    ```bash
    touch .env
    ```

2.  **Add Keys (Example Configuration)**:
    ```env
    # Example for future LLM integration
    VITE_OPENAI_API_KEY=your_sk_key_here
    
    # Example for OpenWeatherMap integration
    VITE_WEATHER_API_KEY=your_weather_key_here
    ```

3.  **Update Logic**: You would then update `src/agent/travelAgent.js` to call these APIs instead of the local regex/mock tools.

---

## 🧪 Testing the Flow

Once running, try this conversation flow:

1.  **User**: "Plan a trip to Ooty."
2.  **Agent**: "Ooty is a great choice! How many days are you planning for?"
3.  **User**: "I want to go for 2 days."
4.  **Agent**: "Okay, a 2-day trip to Ooty. Shall I build the itinerary?"
5.  **User**: "Yes, please."
6.  **(Visual)**: The app will generate and display a 2-day card view.
7.  **User**: "What is the weather like?"
8.  **Agent**: "Currently in Ooty, it's 18°C and Cloudy..."

---

## 📁 Project Structure

*   `src/agent/`: The "Brain". Contains the State Machine (`travelAgent.js`) and Tools (`tools.js`).
*   `src/components/`: React UI components (Voice Interface, Chat, Itinerary Cards).
*   `src/data/`: Static datasets for the demo.
*   `src/hooks/`: Custom React hooks (e.g., `useSpeech`).

---
