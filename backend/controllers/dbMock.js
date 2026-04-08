// In-memory mock replacing actual Firestore for instant lightweight local dev
// Replaces the need for complex Firebase Admin setup while maintaining the same structure
const users = new Map();     // userId -> {name, email, age, height, weight, dietType, goal, calorieTarget, bmi}
const targets = new Map();   // userId -> [{targetId, type, value, startDate, endDate, status, progress, daysTaken}]
const user_logs = new Map(); // userId -> { dateString: { mealsConsumed: [], totalCalories: 0, waterIntake: 0 } }
const suggestions = new Map(); // userId -> [{message, reason, date}]

module.exports = { users, targets, user_logs, suggestions };
