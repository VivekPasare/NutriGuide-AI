// --- FIREBASE CONFIG MOCK ---
let auth = null;
let currentUserId = localStorage.getItem('mockUserId') || null;
const API_BASE = 'http://localhost:3000/api';

const getHeaders = () => ({
    'Content-Type': 'application/json',
    'user-id': currentUserId
});

// --- QUOTES ---
const quotes = [
    "Eat healthy, live longer.",
    "Your body deserves the best fuel.",
    "Healthy eating is a lifestyle, not a diet.",
    "Take care of your body. It's the only place you have to live.",
    "Invest in your health today for a brighter tomorrow."
];

// --- AUTH LOGIC ---
const updateAuthUI = () => {
    if(currentUserId) {
        document.getElementById('guestNav').style.display = 'none';
        document.getElementById('userNav').style.display = 'block';
        document.getElementById('nav-dashboard').click();
        
        // Extract name for banner
        const namePart = currentUserId.split('@')[0];
        document.getElementById('dashName').textContent = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        document.getElementById('healthQuote').textContent = `"${quotes[Math.floor(Math.random() * quotes.length)]}"`;
        
        loadDashboardData();
    } else {
        document.getElementById('guestNav').style.display = 'block';
        document.getElementById('userNav').style.display = 'none';
        document.getElementById('nav-auth').click();
    }
};

document.getElementById('authForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('authEmail').value;
    currentUserId = email;
    localStorage.setItem('mockUserId', email);
    updateAuthUI();
});

document.getElementById('googleSignInBtn').addEventListener('click', () => {
    currentUserId = "guest_user_" + Math.floor(Math.random()*1000);
    localStorage.setItem('mockUserId', currentUserId);
    updateAuthUI();
});

document.getElementById('nav-logout').addEventListener('click', () => {
    currentUserId = null;
    localStorage.removeItem('mockUserId');
    updateAuthUI();
});

// --- NAVIGATION ---
const links = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

links.forEach(link => {
  link.addEventListener('click', (e) => {
    if(link.id === 'nav-logout') return;
    
    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(link.dataset.page).classList.add('active');
    
    if(link.id === 'nav-profile') loadProfile();
    if(link.id === 'nav-goals') loadGoals();
    if(link.id === 'nav-history') loadHistory();
    if(link.id === 'nav-dashboard') loadDashboardData();
  });
});

// --- THEME ---
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  if (document.body.getAttribute('data-theme') === 'dark') {
    document.body.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  } else {
    document.body.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }
});
if(localStorage.getItem('theme') === 'dark') document.body.setAttribute('data-theme', 'dark');

// --- PROFILE ---
async function loadProfile() {
    try {
        const res = await fetch(`${API_BASE}/profile`, { headers: getHeaders() });
        const data = await res.json();
        if(data.name) document.getElementById('dashName').textContent = data.name;
        document.getElementById('profName').value = data.name || '';
        document.getElementById('profAge').value = data.age || '';
        document.getElementById('profHeight').value = data.height || '';
        document.getElementById('profWeight').value = data.weight || '';
        document.getElementById('profDiet').value = data.dietType || 'Balanced';
        document.getElementById('profGoal').value = data.goal || 'maintain';
        document.getElementById('profCalories').value = data.calorieTarget || 2000;
        document.getElementById('profBmi').textContent = data.bmi || 0;
    } catch(e) {}
}

document.getElementById('saveProfileBtn').addEventListener('click', async () => {
    const data = {
        name: document.getElementById('profName').value,
        age: document.getElementById('profAge').value,
        height: document.getElementById('profHeight').value,
        weight: document.getElementById('profWeight').value,
        dietType: document.getElementById('profDiet').value,
        goal: document.getElementById('profGoal').value,
        calorieTarget: document.getElementById('profCalories').value
    };
    try {
        const res = await fetch(`${API_BASE}/profile`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) });
        const result = await res.json();
        document.getElementById('profBmi').textContent = result.profile.bmi;
        if(result.profile.name) document.getElementById('dashName').textContent = result.profile.name;
    } catch(e) { }
});

// --- DASHBOARD GRAPHS & LOGIC ---
async function loadDashboardData() {
    if(!currentUserId) return;
    try {
        const res = await fetch(`${API_BASE}/profile`, { headers: getHeaders() });
        const profile = await res.json();
        const maxCal = profile.calorieTarget || 2000;
        document.getElementById('maxCalLbl').textContent = `/ ${maxCal}`;

        const hRes = await fetch(`${API_BASE}/history`, { headers: getHeaders() });
        const hData = await hRes.json();
        const logs = hData.logs;
        
        let todayLog = { totalCalories: 0, waterIntake: 0, mealsConsumed: [] };
        if(logs.length > 0) todayLog = logs[logs.length-1];

        // Update Stats Cards
        document.getElementById('dashCal').textContent = todayLog.totalCalories;
        document.getElementById('dashWater').textContent = todayLog.waterIntake;
        
        // Mock health score computation based on logic (0-100)
        let score = 100;
        if(todayLog.totalCalories > maxCal) score -= ((todayLog.totalCalories - maxCal)/maxCal)*100;
        if(todayLog.mealsConsumed.length < 2 && todayLog.totalCalories > 0) score -= 20;
        score = Math.max(0, Math.min(100, Math.floor(score)));
        document.getElementById('dashScore').textContent = todayLog.totalCalories === 0 ? '--' : score;

        // Render Circular Chart (CSS)
        const calPerc = Math.min((todayLog.totalCalories / maxCal) * 100, 100);
        document.getElementById('calCircle').style.setProperty('--prog', `${calPerc}%`);
        document.getElementById('calCircleText').textContent = `${Math.round(calPerc)}%`;

        // Render Weekly Chart
        renderWeeklyChart(logs, maxCal);

        // Render AI Insight Snippet natively
        const insightsBlock = document.getElementById('dashSuggestions');
        insightsBlock.innerHTML = '';
        if(todayLog.mealsConsumed.length === 0) {
            insightsBlock.innerHTML = '<p>Good morning! Make sure to log your first healthy meal of the day to get personalized insights.</p>';
        } else {
            let insightsHtml = `<ul><li>Logged <strong>${todayLog.mealsConsumed.length} meals</strong> today.</li>`;
            if (todayLog.totalCalories > maxCal) insightsHtml += `<li style="color:var(--warning-color);">You are over your calorie limit. Opt for water and light veggies!</li>`;
            else insightsHtml += `<li style="color:var(--success-color);">You are safely within your calorie limit. Great job!</li>`;
            if (todayLog.waterIntake < 1.5) insightsHtml += `<li>Recommendation: You need more hydration. Try to drink another glass of water.</li>`;
            insightsHtml += '</ul>';
            insightsBlock.innerHTML = insightsHtml;
        }

    } catch(e) { console.error(e) }
}

function renderWeeklyChart(logs, maxCal) {
    const chart = document.getElementById('weeklyChart');
    chart.innerHTML = '';
    // Get last 7 days of logs (pad if empty)
    const last7 = logs.slice(-7);
    const daysArr = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    
    // Fill up to 7 bars graphically
    for (let i = 0; i < 7; i++) {
        let l = last7[i];
        let heightPerc = 0;
        let dayLabel = "-";
        if(l) {
            heightPerc = Math.min((l.totalCalories / maxCal) * 100, 100);
            dayLabel = daysArr[new Date(l.date).getDay()] || l.date.substring(5,10);
        }
        chart.innerHTML += `
            <div class="bar-col">
              <div class="bar" style="height:${heightPerc}%" title="${l ? l.totalCalories : 0} kcal"></div>
              <span>${dayLabel}</span>
            </div>
        `;
    }
}

document.getElementById('addWaterBtn').addEventListener('click', async () => {
    await fetch(`${API_BASE}/log-progress`, {
        method: 'POST', headers: getHeaders(), body: JSON.stringify({ water: 0.5 })
    });
    loadDashboardData();
});

// --- GOALS AND OTHERS RE-USED ---
async function loadGoals() {
    try {
        const res = await fetch(`${API_BASE}/goals`, { headers: getHeaders() });
        const goals = await res.json();
        const list = document.getElementById('goalsList');
        list.innerHTML = '';
        goals.forEach(g => {
            const isComp = g.status === 'completed';
            const html = `
                <div class="goal-card ${isComp ? 'completed' : ''}">
                    <h4 style="margin-bottom:0.25rem;">${g.type.toUpperCase()} TARGET: ${g.value}</h4>
                    <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:0.5rem;">Status: <strong>${g.status}</strong> | Time elapsed: ${g.daysTaken} days</p>
                    <progress value="${g.progress}" max="${g.value}"></progress>
                </div>
            `;
            list.innerHTML += html;
        });
    } catch(e) {}
}

document.getElementById('addGoalBtn').addEventListener('click', async () => {
    const data = {
        type: document.getElementById('targetType').value,
        value: document.getElementById('targetValue').value,
        endDate: document.getElementById('targetDate').value
    };
    await fetch(`${API_BASE}/goals`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) });
    loadGoals();
});

async function loadHistory() {
    try {
        const res = await fetch(`${API_BASE}/history`, { headers: getHeaders() });
        const data = await res.json();
        const chart = document.getElementById('historyChart');
        chart.innerHTML = '';
        data.logs.forEach(l => {
            const perc = Math.min((l.totalCalories / 2500) * 100, 100);
            const html = `
                <div class="history-item">
                    <div style="flex: 1;">
                        <h3 style="margin-bottom:0.25rem;">${l.date}</h3>
                        <p style="font-size:0.95rem; color:var(--text-secondary);">Meals: ${l.mealsConsumed.length} | Water: ${l.waterIntake}L</p>
                    </div>
                    <div style="flex: 1; text-align:right;">
                        <span style="font-size:1.4rem; font-weight:700; color:var(--text-primary);">${l.totalCalories} kcal</span>
                        <div class="trend-bar" style="width: ${perc}%; margin-left:auto;"></div>
                    </div>
                </div>
            `;
            chart.innerHTML += html;
        });
    } catch(e) {}
}

// Analyzer
document.getElementById('analyzeBtn').addEventListener('click', async () => {
  const input = document.getElementById('foodInput').value;
  if(!input) return alert('Enter food first');
  document.getElementById('analyzeBtn').textContent = 'Analyzing Nutritional Value...';
  try {
    const res = await fetch(`${API_BASE}/analyze-food`, {
      method: 'POST', headers: getHeaders(), body: JSON.stringify({ foodInput: input })
    });
    const data = await res.json();
    document.getElementById('analyzeResult').style.display = 'block';
    document.getElementById('estCals').textContent = data.caloriesEst;
    document.getElementById('estProtein').textContent = data.proteinEst + 'g';
    
    document.getElementById('suggestionsList').innerHTML = data.suggestions.map(s => `<div class="suggestion-box">${s}</div>`).join('');
  } catch(e) { }
  document.getElementById('analyzeBtn').textContent = 'Analyze Nutritional Impact';
  loadDashboardData();
});

document.getElementById('recommendBtn').addEventListener('click', async () => {
  const goal = document.getElementById('goalSelect').value;
  document.getElementById('recommendBtn').textContent = 'Thinking...';
  try {
    const res = await fetch(`${API_BASE}/recommend-meal`, {
      method: 'POST', headers: getHeaders(), body: JSON.stringify({ goal })
    });
    const data = await res.json();
    document.getElementById('recommendResult').style.display = 'block';
    document.getElementById('recName').textContent = data.recommendation.name;
    document.getElementById('recReason').textContent = data.recommendation.reason;
  } catch(e) { }
  document.getElementById('recommendBtn').textContent = 'Generate Smart Suggestion';
});

// Run Init
updateAuthUI();
