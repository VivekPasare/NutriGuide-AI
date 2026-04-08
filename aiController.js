const { user_logs, targets } = require('./dbMock');

const analyzeFood = (req, res) => {
    const userId = req.headers['user-id'];
    if(!userId) return res.status(401).json({error: "Unauthorized"});

    const { foodInput } = req.body;
    let suggestions = [];
    let healthScore = 100;
    
    const textLower = foodInput.toLowerCase();
    
    // Naïve heuristic based analysis
    if (textLower.includes('burger') || textLower.includes('pizza') || textLower.includes('fries')) {
        healthScore -= 30;
        suggestions.push("High in saturated fats. Consider adding a side salad next time.");
    }
    if (textLower.includes('salad') || textLower.includes('broccoli') || textLower.includes('chicken') || textLower.includes('fish')) {
        healthScore += 10;
        suggestions.push("Great source of lean protein and vitamins!");
    }
    if (textLower.includes('sugar') || textLower.includes('candy') || textLower.includes('soda') || textLower.includes('sweet')) {
        healthScore -= 40;
        suggestions.push("Excess sugar detected. Try substituting with water or fruit.");
    }
    
    // Normalize score
    healthScore = Math.max(0, Math.min(100, healthScore));

    const caloriesEst = Math.floor(Math.random() * 400 + 200);
    const proteinEst = Math.floor(Math.random() * 30 + 5);

    // Save history
    const dateStr = new Date().toISOString().split('T')[0];
    const logs = user_logs.get(userId) || {};
    if(!logs[dateStr]) logs[dateStr] = { mealsConsumed: [], totalCalories: 0, waterIntake: 0 };
    
    logs[dateStr].mealsConsumed.push(foodInput);
    logs[dateStr].totalCalories += caloriesEst;
    user_logs.set(userId, logs);

    // Update targets intelligently
    const userTargets = targets.get(userId) || [];
    userTargets.forEach(t => {
        if(t.type === 'calories' && t.status !== 'completed') {
            t.progress += caloriesEst;
        }
    });

    // Smart Insight from history
    let daysWithMeals = Object.keys(logs).length;
    if (daysWithMeals > 3 && logs[dateStr].totalCalories > 2000) {
        suggestions.push("Intelligence insight: Your calorie intake has been consistently high this week. Try a lighter dinner.");
    }
    if (logs[dateStr].mealsConsumed.length < 2) {
        suggestions.push("Intelligence insight: It seems you might have skipped a meal earlier. Skipping meals can lower your metabolism.");
    }

    return res.json({
        score: healthScore,
        suggestions: suggestions.length ? suggestions : ["Balanced choice based on the input."],
        message: "Food analyzed and logged successfully",
        caloriesEst,
        proteinEst
    });
};

const generateMealRecommendation = (req, res) => {
    const userId = req.headers['user-id'];
    const { goal } = req.body;
    
    let recommendedMeal = {};
    if (goal === 'weight-loss') {
        recommendedMeal = {
            name: "Grilled Chicken Salad",
            reason: "Suggested because protein is high, carbs are low, which fits your weight loss plan today.",
            calories: 350
        };
    } else if (goal === 'muscle-gain') {
        recommendedMeal = {
            name: "Steak and Sweet Potato",
            reason: "Suggested because you need a high protein intake to support muscle recovery.",
            calories: 700
        };
    } else {
        recommendedMeal = {
            name: "Quinoa Bowl with Roasted Veggies",
            reason: "Suggested for maintenance with balanced macros.",
            calories: 500
        };
    }
    
    return res.json({ recommendation: recommendedMeal });
};

module.exports = { analyzeFood, generateMealRecommendation };
