const { users } = require('./dbMock');

const getProfile = (req, res) => {
    const userId = req.headers['user-id'];
    if(!userId) return res.status(401).json({error: "Unauthorized"});
    
    const profile = users.get(userId) || {
        name: '', email: '', age: '', height: '', weight: '', dietType: 'Balanced', goal: 'maintain', calorieTarget: 2000, bmi: 0
    };
    res.json(profile);
};

const saveProfile = (req, res) => {
    const userId = req.headers['user-id'];
    if(!userId) return res.status(401).json({error: "Unauthorized"});
    
    const data = req.body;
    let bmi = 0;
    if (data.weight && data.height) {
        const h_m = parseFloat(data.height) / 100;
        bmi = (parseFloat(data.weight) / (h_m * h_m)).toFixed(1);
    }
    
    users.set(userId, { ...data, bmi });
    res.json({ success: true, profile: users.get(userId) });
};

module.exports = { getProfile, saveProfile };
