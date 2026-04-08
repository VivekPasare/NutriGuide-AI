const { targets } = require('./dbMock');

const getGoals = (req, res) => {
    const userId = req.headers['user-id'];
    if(!userId) return res.status(401).json({error: "Unauthorized"});
    
    const userTargets = targets.get(userId) || [];
    
    // Auto-calculate days taken and completion
    const currentDate = new Date();
    userTargets.forEach(t => {
        if(t.status !== 'completed' && t.type === 'calories' && t.progress >= t.value) {
            t.status = 'completed';
            const sDate = new Date(t.startDate);
            const diffTime = Math.abs(currentDate - sDate);
            t.daysTaken = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        }
    });
    
    res.json(userTargets);
};

const addGoal = (req, res) => {
    const userId = req.headers['user-id'];
    if(!userId) return res.status(401).json({error: "Unauthorized"});
    
    const userTargets = targets.get(userId) || [];
    const newTarget = {
        targetId: 't_' + Date.now(),
        type: req.body.type,
        value: parseInt(req.body.value),
        startDate: new Date().toISOString(),
        endDate: req.body.endDate,
        status: 'pending',
        progress: 0,
        daysTaken: 0
    };
    
    userTargets.push(newTarget);
    targets.set(userId, userTargets);
    res.json({ success: true, target: newTarget });
};

module.exports = { getGoals, addGoal };
