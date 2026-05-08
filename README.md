# EngineRoom | Modular Single Page Application (SPA)

EngineRoom is a professional-grade dashboard designed to unify multiple productivity tools into a single, seamless user experience. This project represents the evolution of five independent practice applications into a cohesive, modular architecture.

## 🚀 The Modular Journey: Learning & Operations

Building the EngineRoom was a strategic exercise in transitioning from basic web scripts to a **Senior Frontend Architect** mindset. The following operations and methodologies were utilized to consolidate the platform:

### 1. Modular Architecture (ES6 Modules)
- **Operation:** Refactored five standalone apps (To-Do, Weather, Expense Tracker, E-Commerce, Quiz) into independent JavaScript modules.
- **Experience:** Learned to use `export` and `import` functions to create a decoupled codebase, ensuring that logic for one module (like the Quiz) does not interfere with another (like the Weather API).

### 2. State Management & DOM Manipulation
- **Operation:** Implemented a central "Controller" (`main.js`) to manage the lifecycle of each application.
- **Experience:** Mastered Single Page Application (SPA) logic by replacing disruptive browser refreshes with manual DOM updates, maintaining a fluid user state across transitions.

### 3. Scoped Styling & UI/UX Design
- **Operation:** Reorganized CSS into a global hierarchy using specific class prefixes and CSS isolation techniques.
- **Experience:** Developed a professional dark-themed dashboard that uses smooth transitions and opacity shifts to reveal content, moving away from standard, static page loads.

### 4. API Integration & Error Handling
- **Operation:** Utilized `async/await` and `fetch` to integrate real-time weather data.
- **Experience:** Enhanced the user experience by implementing robust error handling and UI feedback states (e.g., "City not found" messages).

## 🛠 Project Components
- **To-Do List:** Task management with local storage persistence.
- **Weather App:** Real-time data retrieval via OpenWeather API.
- **Expense Tracker:** Financial monitoring with calculated totals.
- **E-Commerce Shop:** Product rendering and cart management logic.
- **IPL Quiz Game:** Dynamic question-answering system with score tracking.

## 🏁 Learner Perspective
This project served as a deep dive into **advanced frontend orchestration**. It bridged the gap between writing code that "just works" and building systems that are **scalable, maintainable, and modular**. The result is a high-performance workspace that demonstrates mastery over modern JavaScript ecosystems.

---
*Developed as a capstone project for modular web design and SPA architecture.*
