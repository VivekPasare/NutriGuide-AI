🥗 NutriGuide AI – Smart Food Decision Assistant

🔗 Live Demo: https://profound-paletas-393e8a.netlify.app/

---

📌 Problem Statement

Making healthy eating decisions is difficult in a fast-paced lifestyle. Tracking nutrition manually is time-consuming, and generic diet plans fail to adapt to real-life situations such as budget constraints, missed nutrients, and changing habits.

---

🚀 Solution Overview

NutriGuide AI is a smart food and health assistant that helps users make better dietary choices using a lightweight AI-driven approach. It analyzes user input, tracks habits, and provides personalized recommendations with clear explanations.

---

🧠 Approach & Logic

- Food Analysis:
  Parses user food inputs and evaluates nutritional value using rule-based heuristics.

- Smart Recommendations:
  Suggests personalized meals based on user goals (weight loss, gain, maintenance).

- Health Score Generation:
  Calculates a daily health score based on:
  
  (ideal intake / actual intake) × 100
  
  Adjusted using nutritional factors like sugar, fat, and protein.

- Explainability:
  Provides reasons behind each recommendation to build user trust.

---

🏗️ Architecture

Frontend (HTML, CSS, JavaScript)
        ↓
REST API (Fetch)
        ↓
Backend (Node.js + Express)
        ↓
Database (Firebase Firestore)

---

✨ Features

1. 🥗 Smart Meal Recommendations (goal-based)
2. 📊 Food Analyzer (calories & nutrients)
3. 💯 Daily Health Score Dashboard
4. 📈 Habit Tracker (water, calories)
5. 📍 Location-based suggestions (Google Maps)
6. 🧠 Explainable AI recommendations
7. 🎨 Modern UI with animations & dark/light mode

---

☁️ Technologies Used

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: Firebase Firestore
- Hosting: Netlify (Frontend), Google Cloud Run (Backend)
- APIs: Google Maps API

---

🛠️ How to Run Locally

1. Clone the repository:
   
   git clone https://github.com/VivekPasare/NutriGuide-AI.git
cd NutriGuide-AI

2. Install dependencies:
   
   npm install

3. Run the server:
   
   npm run dev

4. Open in browser:
   
   http://localhost:3000

---

⚠️ Important Notes

- Do not upload "node_modules" (use ".gitignore")
- Google Maps API may require billing setup
- Firebase is used in a simplified/mock mode for demo

---

📂 Project Structure

/public   → Frontend files (HTML, CSS, JS)
/backend  → Express APIs & AI logic
/config   → Firebase & integrations

---

📌 Future Improvements

- Real AI/ML model integration 🤖
- Mobile app version 📱
- Advanced analytics dashboard 📊
- User authentication system 🔐

---

👨‍💻 Author

Vivek Pasare

---

⭐ If you like this project, give it a star on GitHub!
