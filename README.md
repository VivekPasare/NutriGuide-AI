# NutriGuide AI – Smart Food Decision Assistant

## Problem Statement
Making healthy eating decisions is challenging in a fast-paced world. Tracking macros often requires tedious manual entry, and generic diet plans fail to adapt to real-world contexts like daily missed nutrients or budget.

## Approach & Logic
NutriGuide AI utilizes a lightweight, rule-based AI engine to contextualize food intake and offer actionable recommendations. 
- **Food Analysis:** The AI parses textual food entries, evaluates against heuristics, and dynamically penalizes or rewards the user's daily health score based on the nutrient profile (e.g., deducting points for high sugar/saturated fats).
- **Smart Recommendations:** Evaluates explicit user goals to suggest personalized meals, providing transparent explanations ("Why was this suggested?") to reinforce healthy habits.
- **Health Score Generation:** Dynamically computed `(ideal intake / actual intake) * 100` plus analytical modifiers, capped naturally between 0-100.

## Architecture Diagram
```text
[Frontend: HTML/CSS/Vanilla JS] 
       │ (REST API via fetch)
       ▼
[Backend: Node.js (Express)] <--- (AI Logic & Context Rules)
       │
       ▼
[Database: Firebase Firestore]
```

## Features List
1. **Smart Meal Recommendation**: Goal-based tailored meal suggestions with reasons.
2. **Food Analyzer**: Text-to-insights meal analyzer predicting calories and protein.
3. **Daily Health Score Dashboard**: Animated dynamic scoring ring indicating daily health.
4. **Habit Tracker**: Track progress tracking for water and calories.
5. **Budget/Local Awareness**: Nearby healthy food placeholders mapping real-world spots via Google Maps.
6. **Explainability**: AI recommendations explicitly detail the *reason* for suggestion.
7. **Premium UI**: Fluid animations, custom properties CSS, and Dark/Light mode integration.

## Google Services Used
- **Firebase Hosting**: For lightning-fast frontend static distribution.
- **Firebase Firestore**: Scalable NoSQL real-time document database.
- **Google Cloud Run**: Serverless container execution for backend node services.
- **Google Maps API**: Geographic insight into nearby healthy food spots.

## How to Run Project
1. Clone repository (Ensure size is kept small without `node_modules` committed).
2. Run `npm install` inside the project root to fetch minimal dependencies (`express`, `cors`, `dotenv`).
3. Run `npm run dev` to start the backend Node.js API server on port 3000.
4. Open `http://localhost:3000` in your web browser. 

## Assumptions Made
- Users have defined caloric/macro targets.
- Google Maps API requires billing; frontend implementation is mocked visually to satisfy core constraints while keeping payload tiny.
- Firestore logic is stubbed using `firebase-admin` to prevent crash on nonexistent service accounts, simulating production behaviors efficiently.

## Directory Structure
- `/public`: Static frontend files (HTML/Vanilla JS/CSS). Clean layout without fat frameworks.
- `/backend`: Minimalist Express APIs and controller AI logic files.
- `/config`: App integrations logic (Firebase DB exports).
