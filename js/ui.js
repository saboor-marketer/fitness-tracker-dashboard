// UI Management
const UI = {
    // Show toast notification
    showToast(message, type = 'success') {
        const toastEl = document.getElementById('liveToast');
        const toastMessage = document.getElementById('toastMessage');
        const toastIcon = toastEl.querySelector('.toast-header i');
        
        toastMessage.textContent = message;
        
        // Update icon based on type
        toastIcon.className = 'bi me-2';
        if (type === 'success') {
            toastIcon.classList.add('bi-check-circle', 'text-success');
        } else if (type === 'error') {
            toastIcon.classList.add('bi-x-circle', 'text-danger');
        } else if (type === 'warning') {
            toastIcon.classList.add('bi-exclamation-circle', 'text-warning');
        } else {
            toastIcon.classList.add('bi-info-circle', 'text-primary');
        }
        
        const toast = new bootstrap.Toast(toastEl);
        toast.show();
    },

    // Toggle sidebar
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar-wrapper');
        const pageContent = document.getElementById('page-content-wrapper');
        const overlay = document.querySelector('.sidebar-overlay');
        
        if (window.innerWidth <= 576) {
            // Mobile: show/hide with overlay
            sidebar.classList.toggle('show');
            if (overlay) {
                overlay.classList.toggle('show');
            }
        } else {
            // Desktop: collapse/expand
            sidebar.classList.toggle('collapsed');
            pageContent.classList.toggle('expanded');
        }
    },

    // Toggle dark/light mode
    toggleTheme() {
        const body = document.body;
        const themeBtn = document.getElementById('themeToggle');
        const themeIcon = themeBtn.querySelector('i');
        const themeText = themeBtn.querySelector('span');
        
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            Storage.setTheme('dark');
            themeIcon.classList.remove('bi-moon');
            themeIcon.classList.add('bi-sun');
            themeText.textContent = 'Light Mode';
        } else {
            Storage.setTheme('light');
            themeIcon.classList.remove('bi-sun');
            themeIcon.classList.add('bi-moon');
            themeText.textContent = 'Dark Mode';
        }
    },

    // Initialize theme
    initTheme() {
        const theme = Storage.getTheme();
        const body = document.body;
        const themeBtn = document.getElementById('themeToggle');
        
        if (themeBtn) {
            const themeIcon = themeBtn.querySelector('i');
            const themeText = themeBtn.querySelector('span');
            
            if (theme === 'dark') {
                body.classList.add('dark-mode');
                themeIcon.classList.remove('bi-moon');
                themeIcon.classList.add('bi-sun');
                themeText.textContent = 'Light Mode';
            }
        }
    },

    // Update user name display
    updateUserName() {
        const profile = Storage.getUserProfile();
        const userNameEl = document.getElementById('userName');
        if (userNameEl) {
            userNameEl.textContent = profile.name;
        }
    },

    // Update dashboard stats
    updateDashboardStats() {
        const workouts = Storage.getWorkouts();
        const goals = Storage.getGoals();
        const profile = Storage.getUserProfile();
        const water = Storage.getWaterIntake();
        
        // Calories burned today
        const today = new Date().toDateString();
        const todayWorkouts = workouts.filter(w => 
            new Date(w.date).toDateString() === today && w.status === 'Completed'
        );
        const caloriesBurned = todayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
        
        // Workouts completed today
        const workoutsCompleted = todayWorkouts.length;
        
        // Active goals
        const activeGoals = goals.length;
        
        // Workout time today
        const workoutTime = todayWorkouts.reduce((sum, w) => sum + w.duration, 0);
        
        // Current weight
        const currentWeight = profile.weight;
        
        // Water intake
        const waterCount = water.today === today ? water.count : 0;
        
        // Update DOM
        const caloriesEl = document.getElementById('caloriesBurned');
        const workoutsEl = document.getElementById('workoutsCompleted');
        const goalsEl = document.getElementById('activeGoals');
        const timeEl = document.getElementById('workoutTime');
        const weightEl = document.getElementById('currentWeight');
        const waterEl = document.getElementById('waterIntake');
        const miniWaterEl = document.getElementById('miniWaterCount');
        
        if (caloriesEl) caloriesEl.textContent = caloriesBurned;
        if (workoutsEl) workoutsEl.textContent = workoutsCompleted;
        if (goalsEl) goalsEl.textContent = activeGoals;
        if (timeEl) timeEl.innerHTML = `${workoutTime}<span class="text-muted fs-6">min</span>`;
        if (weightEl) weightEl.innerHTML = `${currentWeight}<span class="text-muted fs-6">kg</span>`;
        if (waterEl) waterEl.innerHTML = `${waterCount}<span class="text-muted fs-6">/${water.goal}</span>`;
        if (miniWaterEl) miniWaterEl.textContent = waterCount;
    },

    // Update achievements display
    updateAchievements() {
        const achievements = Storage.getAchievements();
        const badges = document.querySelectorAll('.achievement-badge');
        
        badges.forEach(badge => {
            const achievementId = badge.dataset.achievement;
            if (achievements[achievementId]) {
                badge.classList.remove('locked');
            } else {
                badge.classList.add('locked');
            }
        });
    },

    // Check and unlock achievements
    checkAchievements() {
        const workouts = Storage.getWorkouts();
        const streak = Storage.getWorkoutStreak();
        const achievements = Storage.getAchievements();
        
        // First workout
        if (!achievements['first-workout'] && workouts.length >= 1) {
            Storage.unlockAchievement('first-workout');
            this.showToast('🏆 Achievement Unlocked: First Workout!', 'success');
        }
        
        // 7-day streak
        if (!achievements['7-day-streak'] && streak.current >= 7) {
            Storage.unlockAchievement('7-day-streak');
            this.showToast('🏆 Achievement Unlocked: 7-Day Streak!', 'success');
        }
        
        // 100 workouts
        if (!achievements['100-workouts'] && workouts.length >= 100) {
            Storage.unlockAchievement('100-workouts');
            this.showToast('🏆 Achievement Unlocked: 100 Workouts!', 'success');
        }
        
        this.updateAchievements();
    },

    // Add water intake
    addWater() {
        const water = Storage.addWater();
        const today = new Date().toDateString();
        const count = water.today === today ? water.count : 0;
        
        const waterEl = document.getElementById('waterIntake');
        const miniWaterEl = document.getElementById('miniWaterCount');
        
        if (waterEl) waterEl.innerHTML = `${count}<span class="text-muted fs-6">/${water.goal}</span>`;
        if (miniWaterEl) miniWaterEl.textContent = count;
        
        if (count >= water.goal) {
            this.showToast('🎉 Daily water goal reached!', 'success');
        } else {
            this.showToast('💧 Water added!', 'success');
        }
    },

    // Render workout cards
    renderWorkouts(workouts, container) {
        if (!container) return;
        
        container.innerHTML = '';
        
        if (workouts.length === 0) {
            container.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-dumbbell display-4 text-muted"></i>
                    <p class="text-muted mt-3">No workouts yet. Add your first workout!</p>
                </div>
            `;
            return;
        }
        
        workouts.forEach(workout => {
            const card = document.createElement('div');
            card.className = 'workout-card fade-in';
            card.innerHTML = `
                <div class="workout-header">
                    <div class="workout-info">
                        <h5 class="workout-name">${workout.name}</h5>
                        <span class="badge bg-${this.getCategoryColor(workout.category)}">${workout.category}</span>
                        <span class="badge bg-${this.getDifficultyColor(workout.difficulty)}">${workout.difficulty}</span>
                    </div>
                    <div class="workout-status">
                        <span class="badge ${workout.status === 'Completed' ? 'bg-success' : 'bg-warning'}">
                            ${workout.status}
                        </span>
                    </div>
                </div>
                <div class="workout-details">
                    <div class="detail-item">
                        <i class="bi bi-clock"></i>
                        <span>${workout.duration} min</span>
                    </div>
                    <div class="detail-item">
                        <i class="bi bi-fire"></i>
                        <span>${workout.caloriesBurned} cal</span>
                    </div>
                    <div class="detail-item">
                        <i class="bi bi-tools"></i>
                        <span>${workout.equipment}</span>
                    </div>
                </div>
                <div class="workout-actions">
                    <button class="btn btn-sm btn-outline-primary edit-workout" data-id="${workout.id}">
                        <i class="bi bi-pencil"></i> Edit
                    </button>
                    <button class="btn btn-sm btn-outline-success complete-workout" data-id="${workout.id}">
                        <i class="bi bi-check"></i> Complete
                    </button>
                    <button class="btn btn-sm btn-outline-danger delete-workout" data-id="${workout.id}">
                        <i class="bi bi-trash"></i> Delete
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    },

    // Get category color
    getCategoryColor(category) {
        const colors = {
            'Strength': 'primary',
            'Cardio': 'danger',
            'Yoga': 'success',
            'HIIT': 'warning'
        };
        return colors[category] || 'secondary';
    },

    // Get difficulty color
    getDifficultyColor(difficulty) {
        const colors = {
            'Beginner': 'success',
            'Intermediate': 'warning',
            'Advanced': 'danger'
        };
        return colors[difficulty] || 'secondary';
    },

    // Render goal cards
    renderGoals(goals, container) {
        if (!container) return;
        
        container.innerHTML = '';
        
        if (goals.length === 0) {
            container.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-bullseye display-4 text-muted"></i>
                    <p class="text-muted mt-3">No goals yet. Set your first fitness goal!</p>
                </div>
            `;
            return;
        }
        
        goals.forEach(goal => {
            const progress = Math.min((goal.current / goal.target) * 100, 100);
            const card = document.createElement('div');
            card.className = 'goal-card fade-in';
            card.innerHTML = `
                <div class="goal-header">
                    <h5 class="goal-name">${goal.name}</h5>
                    <button class="btn btn-sm btn-outline-danger delete-goal" data-id="${goal.id}">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
                <div class="goal-progress">
                    <div class="progress">
                        <div class="progress-bar bg-success" style="width: ${progress}%"></div>
                    </div>
                    <div class="progress-text">
                        <span>${goal.current} / ${goal.target} ${goal.unit}</span>
                        <span>${Math.round(progress)}%</span>
                    </div>
                </div>
                <div class="goal-deadline">
                    <i class="bi bi-calendar"></i>
                    <span>Deadline: ${goal.deadline}</span>
                </div>
                <div class="goal-actions">
                    <button class="btn btn-sm btn-primary update-goal" data-id="${goal.id}">
                        <i class="bi bi-plus"></i> Update Progress
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    },

    // Render nutrition logs
    renderNutrition(nutrition, container) {
        if (!container) return;
        
        container.innerHTML = '';
        
        const mealTypes = ['breakfast', 'lunch', 'dinner', 'snacks'];
        const mealLabels = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
        
        mealTypes.forEach((type, index) => {
            const meals = nutrition[type];
            const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
            
            const section = document.createElement('div');
            section.className = 'nutrition-section';
            section.innerHTML = `
                <div class="section-header">
                    <h5>${mealLabels[index]}</h5>
                    <span class="total-calories">${totalCalories} cal</span>
                </div>
                <div class="meals-list" data-type="${type}">
                    ${meals.length === 0 ? '<p class="text-muted">No meals logged</p>' : ''}
                </div>
                <button class="btn btn-sm btn-outline-primary add-meal" data-type="${type}">
                    <i class="bi bi-plus"></i> Add Meal
                </button>
            `;
            container.appendChild(section);
            
            // Render individual meals
            const mealsList = section.querySelector('.meals-list');
            meals.forEach(meal => {
                const mealItem = document.createElement('div');
                mealItem.className = 'meal-item';
                mealItem.innerHTML = `
                    <div class="meal-info">
                        <span class="meal-name">${meal.name}</span>
                        <span class="meal-calories">${meal.calories} cal</span>
                    </div>
                    <button class="btn btn-sm btn-outline-danger delete-meal" data-id="${meal.id}" data-type="${type}">
                        <i class="bi bi-trash"></i>
                    </button>
                `;
                mealsList.appendChild(mealItem);
            });
        });
    },

    // Calculate total nutrition
    calculateTotalNutrition(nutrition) {
        const allMeals = [
            ...nutrition.breakfast,
            ...nutrition.lunch,
            ...nutrition.dinner,
            ...nutrition.snacks
        ];
        
        return {
            calories: allMeals.reduce((sum, meal) => sum + (meal.calories || 0), 0),
            protein: allMeals.reduce((sum, meal) => sum + (meal.protein || 0), 0),
            carbs: allMeals.reduce((sum, meal) => sum + (meal.carbs || 0), 0),
            fat: allMeals.reduce((sum, meal) => sum + (meal.fat || 0), 0)
        };
    },

    // Initialize event listeners
    initEventListeners() {
        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebar-toggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => this.toggleSidebar());
        }
        
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
        
        // Add water button
        const addWaterBtn = document.getElementById('addWaterBtn');
        if (addWaterBtn) {
            addWaterBtn.addEventListener('click', () => this.addWater());
        }
        
        // Mobile sidebar overlay
        const overlay = document.querySelector('.sidebar-overlay');
        if (overlay) {
            overlay.addEventListener('click', () => this.toggleSidebar());
        }
    }
};
