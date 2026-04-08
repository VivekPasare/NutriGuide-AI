const { user_logs } = require('./dbMock');

const getHistory = (req, res) => {
    const userId = req.headers['user-id'];
    if(!userId) return res.status(401).json({error: "Unauthorized"});
    
    const logs = user_logs.get(userId) || {};
    
    // Transform into an array format for charts/weekly summaries
    let logArray = Object.keys(logs).map(dateStr => ({
        date: dateStr,
        ...logs[dateStr]
    })).sort((a,b) => new Date(a.date) - new Date(b.date));
    
    res.json({ logs: logArray });
};

const logProgress = (req, res) => {
    // Utility endpoint to add water or general tracking
    const userId = req.headers['user-id'];
    if(!userId) return res.status(401).json({error: "Unauthorized"});
    
    const { water } = req.body;
    const logs = user_logs.get(userId) || {};
    const dateStr = new Date().toISOString().split('T')[0];
    
    if(!logs[dateStr]) logs[dateStr] = { mealsConsumed: [], totalCalories: 0, waterIntake: 0 };
    if(water) logs[dateStr].waterIntake += water;
    
    user_logs.set(userId, logs);
    res.json({ success: true, today: logs[dateStr] });
};

module.exports = { getHistory, logProgress };
