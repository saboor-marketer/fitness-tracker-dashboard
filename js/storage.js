// Local Storage Management
const Storage = {
    // Get data from localStorage
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error(`Error getting ${key} from storage:`, error);
            return defaultValue;
        }
    },

    // Set data to localStorage
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error setting ${key} to storage:`, error);
            return false;
        }
    },

    // Remove data from localStorage
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing ${key} from storage:`, error);
            return false;
        }
    },

    // Clear all data
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing storage:', error);
            return false;
        }
    },

    // Initialize default data
    initializeDefaults() {
        // Default user profile
        if (!this.get('userProfile')) {
            this.set('userProfile', {
                name: 'User',
                age: 25,
                height: 170,
                weight: 70,
                fitnessLevel: 'Beginner',
                targetGoal: 'Stay Fit',
                profilePhoto: null
            });
        }

        // Default workouts
        if (!this.get('workouts')) {
            this.set('workouts', [
                {
                    id: 1,
                    name: 'Morning Run',
                    category: 'Cardio',
                    difficulty: 'Intermediate',
                    duration: 30,
                    caloriesBurned: 300,
                    equipment: 'None',
                    status: 'Planned',
                    date: new Date().toISOString()
                },
                {
                    id: 2,
                    name: 'Strength Training',
                    category: 'Strength',
                    difficulty: 'Advanced',
                    duration: 45,
                    caloriesBurned: 400,
                    equipment: 'Dumbbells',
                    status: 'Completed',
                    date: new Date().toISOString()
                }
            ]);
        }

        // Default goals
        if (!this.get('goals')) {
            this.set('goals', [
                {
                    id: 1,
                    name: 'Lose Weight',
                    target: 5,
                    current: 2,
                    unit: 'kg',
                    deadline: '2024-12-31',
                    category: 'weight'
                },
                {
                    id: 2,
                    name: 'Run 5 km',
                    target: 5,
                    current: 2,
                    unit: 'km',
                    deadline: '2024-12-31',
                    category: 'cardio'
                }
            ]);
        }

        // Default nutrition logs
        if (!this.get('nutrition')) {
            this.set('nutrition', {
                breakfast: [],
                lunch: [],
                dinner: [],
                snacks: []
            });
        }

        // Default water intake
        if (!this.get('waterIntake')) {
            this.set('waterIntake', {
                today: new Date().toDateString(),
                count: 0,
                goal: 8
            });
        }

        // Default BMI history
        if (!this.get('bmiHistory')) {
            this.set('bmiHistory', []);
        }

        // Default achievements
        if (!this.get('achievements')) {
            this.set('achievements', {
                'first-workout': false,
                '7-day-streak': false,
                '100-workouts': false,
                'marathon': false
            });
        }

        // Default theme
        if (!this.get('theme')) {
            this.set('theme', 'light');
        }

        // Default workout streak
        if (!this.get('workoutStreak')) {
            this.set('workoutStreak', {
                current: 0,
                lastWorkoutDate: null,
                best: 0
            });
        }

        // Default weight history
        if (!this.get('weightHistory')) {
            this.set('weightHistory', []);
        }

        // Default calories history
        if (!this.get('caloriesHistory')) {
            this.set('caloriesHistory', []);
        }
    },

    // Workout CRUD operations
    getWorkouts() {
        return this.get('workouts', []);
    },

    addWorkout(workout) {
        const workouts = this.getWorkouts();
        workout.id = Date.now();
        workout.date = new Date().toISOString();
        workouts.push(workout);
        this.set('workouts', workouts);
        return workout;
    },

    updateWorkout(id, updatedWorkout) {
        const workouts = this.getWorkouts();
        const index = workouts.findIndex(w => w.id === id);
        if (index !== -1) {
            workouts[index] = { ...workouts[index], ...updatedWorkout };
            this.set('workouts', workouts);
            return workouts[index];
        }
        return null;
    },

    deleteWorkout(id) {
        const workouts = this.getWorkouts();
        const filtered = workouts.filter(w => w.id !== id);
        this.set('workouts', filtered);
        return filtered;
    },

    // Goals CRUD operations
    getGoals() {
        return this.get('goals', []);
    },

    addGoal(goal) {
        const goals = this.getGoals();
        goal.id = Date.now();
        goals.push(goal);
        this.set('goals', goals);
        return goal;
    },

    updateGoal(id, updatedGoal) {
        const goals = this.getGoals();
        const index = goals.findIndex(g => g.id === id);
        if (index !== -1) {
            goals[index] = { ...goals[index], ...updatedGoal };
            this.set('goals', goals);
            return goals[index];
        }
        return null;
    },

    deleteGoal(id) {
        const goals = this.getGoals();
        const filtered = goals.filter(g => g.id !== id);
        this.set('goals', filtered);
        return filtered;
    },

    // Nutrition operations
    getNutrition() {
        return this.get('nutrition', { breakfast: [], lunch: [], dinner: [], snacks: [] });
    },

    addMeal(type, meal) {
        const nutrition = this.getNutrition();
        nutrition[type].push({ ...meal, id: Date.now() });
        this.set('nutrition', nutrition);
        return nutrition;
    },

    // Water intake operations
    getWaterIntake() {
        return this.get('waterIntake', { today: new Date().toDateString(), count: 0, goal: 8 });
    },

    addWater() {
        const water = this.getWaterIntake();
        const today = new Date().toDateString();
        
        if (water.today !== today) {
            water.today = today;
            water.count = 1;
        } else {
            water.count++;
        }
        
        this.set('waterIntake', water);
        return water;
    },

    resetWater() {
        this.set('waterIntake', { today: new Date().toDateString(), count: 0, goal: 8 });
    },

    // BMI operations
    getBMIHistory() {
        return this.get('bmiHistory', []);
    },

    addBMIRecord(record) {
        const history = this.getBMIHistory();
        history.push({ ...record, date: new Date().toISOString() });
        this.set('bmiHistory', history);
        return history;
    },

    // User profile operations
    getUserProfile() {
        return this.get('userProfile', {
            name: 'User',
            age: 25,
            height: 170,
            weight: 70,
            fitnessLevel: 'Beginner',
            targetGoal: 'Stay Fit',
            profilePhoto: null
        });
    },

    updateUserProfile(profile) {
        this.set('userProfile', profile);
        return profile;
    },

    // Theme operations
    getTheme() {
        return this.get('theme', 'light');
    },

    setTheme(theme) {
        this.set('theme', theme);
    },

    // Achievement operations
    getAchievements() {
        return this.get('achievements', {
            'first-workout': false,
            '7-day-streak': false,
            '100-workouts': false,
            'marathon': false
        });
    },

    unlockAchievement(achievementId) {
        const achievements = this.getAchievements();
        achievements[achievementId] = true;
        this.set('achievements', achievements);
        return achievements;
    },

    // Workout streak operations
    getWorkoutStreak() {
        return this.get('workoutStreak', { current: 0, lastWorkoutDate: null, best: 0 });
    },

    updateWorkoutStreak() {
        const streak = this.getWorkoutStreak();
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();

        if (streak.lastWorkoutDate === today) {
            // Already worked out today
            return streak;
        }

        if (streak.lastWorkoutDate === yesterday) {
            // Consecutive day
            streak.current++;
        } else if (streak.lastWorkoutDate !== today) {
            // Streak broken or first workout
            streak.current = 1;
        }

        streak.lastWorkoutDate = today;
        if (streak.current > streak.best) {
            streak.best = streak.current;
        }

        this.set('workoutStreak', streak);
        return streak;
    },

    // Weight history operations
    getWeightHistory() {
        return this.get('weightHistory', []);
    },

    addWeightRecord(weight) {
        const history = this.getWeightHistory();
        history.push({ weight, date: new Date().toISOString() });
        this.set('weightHistory', history);
        return history;
    },

    // Calories history operations
    getCaloriesHistory() {
        return this.get('caloriesHistory', []);
    },

    addCaloriesRecord(calories) {
        const history = this.getCaloriesHistory();
        history.push({ calories, date: new Date().toISOString() });
        this.set('caloriesHistory', history);
        return history;
    }
};
