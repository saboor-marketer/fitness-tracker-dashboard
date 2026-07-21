// Workouts Page Management
const Workouts = {
    currentWorkouts: [],

    init() {
        Storage.initializeDefaults();
        UI.initTheme();
        UI.initEventListeners();
        this.loadWorkouts();
        this.initEventListeners();
        this.updateStats();
    },

    loadWorkouts() {
        this.currentWorkouts = Storage.getWorkouts();
        this.renderWorkouts(this.currentWorkouts);
    },

    renderWorkouts(workouts) {
        const container = document.getElementById('workoutsList');
        if (!container) return;

        container.innerHTML = '';

        if (workouts.length === 0) {
            container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-dumbbell display-4 text-muted"></i>
                    <p class="text-muted mt-3">No workouts yet. Add your first workout!</p>
                </div>
            `;
            return;
        }

        workouts.forEach(workout => {
            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6';
            col.innerHTML = `
                <div class="workout-card fade-in" data-id="${workout.id}">
                    <div class="workout-header">
                        <div class="workout-info">
                            <h5 class="workout-name">${workout.name}</h5>
                            <div class="workout-badges">
                                <span class="badge bg-${UI.getCategoryColor(workout.category)}">${workout.category}</span>
                                <span class="badge bg-${UI.getDifficultyColor(workout.difficulty)}">${workout.difficulty}</span>
                            </div>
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
                            <span>${workout.equipment || 'None'}</span>
                        </div>
                    </div>
                    <div class="workout-date">
                        <i class="bi bi-calendar"></i>
                        <span>${new Date(workout.date).toLocaleDateString()}</span>
                    </div>
                    <div class="workout-actions">
                        <button class="btn btn-sm btn-outline-primary edit-workout" data-id="${workout.id}">
                            <i class="bi bi-pencil"></i> Edit
                        </button>
                        <button class="btn btn-sm btn-outline-success complete-workout" data-id="${workout.id}" ${workout.status === 'Completed' ? 'disabled' : ''}>
                            <i class="bi bi-check"></i> Complete
                        </button>
                        <button class="btn btn-sm btn-outline-danger delete-workout" data-id="${workout.id}">
                            <i class="bi bi-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(col);
        });
    },

    updateStats() {
        const workouts = this.currentWorkouts;
        
        const totalWorkouts = workouts.length;
        const totalCalories = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
        const totalTime = workouts.reduce((sum, w) => sum + w.duration, 0);
        const completedWorkouts = workouts.filter(w => w.status === 'Completed').length;

        document.getElementById('totalWorkouts').textContent = totalWorkouts;
        document.getElementById('totalCalories').textContent = totalCalories;
        document.getElementById('totalTime').innerHTML = `${totalTime}<span class="text-muted fs-6">min</span>`;
        document.getElementById('completedWorkouts').textContent = completedWorkouts;
    },

    addWorkout(workout) {
        const newWorkout = Storage.addWorkout(workout);
        this.loadWorkouts();
        this.updateStats();
        UI.showToast('Workout added successfully!', 'success');
        
        // Check achievements
        UI.checkAchievements();
        
        // Update workout streak
        if (workout.status === 'Completed') {
            Storage.updateWorkoutStreak();
        }
    },

    updateWorkout(id, updatedWorkout) {
        Storage.updateWorkout(id, updatedWorkout);
        this.loadWorkouts();
        this.updateStats();
        UI.showToast('Workout updated successfully!', 'success');
        
        // Update workout streak if marked as completed
        if (updatedWorkout.status === 'Completed') {
            Storage.updateWorkoutStreak();
        }
    },

    deleteWorkout(id) {
        if (confirm('Are you sure you want to delete this workout?')) {
            Storage.deleteWorkout(id);
            this.loadWorkouts();
            this.updateStats();
            UI.showToast('Workout deleted successfully!', 'success');
        }
    },

    completeWorkout(id) {
        const workout = this.currentWorkouts.find(w => w.id === id);
        if (workout) {
            this.updateWorkout(id, { ...workout, status: 'Completed' });
            Storage.updateWorkoutStreak();
            UI.checkAchievements();
        }
    },

    filterWorkouts() {
        const searchTerm = document.getElementById('searchWorkout').value.toLowerCase();
        const category = document.getElementById('filterCategory').value;
        const difficulty = document.getElementById('filterDifficulty').value;
        const status = document.getElementById('filterStatus').value;
        const sortBy = document.getElementById('sortBy').value;

        let filtered = this.currentWorkouts.filter(workout => {
            const matchesSearch = workout.name.toLowerCase().includes(searchTerm);
            const matchesCategory = !category || workout.category === category;
            const matchesDifficulty = !difficulty || workout.difficulty === difficulty;
            const matchesStatus = !status || workout.status === status;
            return matchesSearch && matchesCategory && matchesDifficulty && matchesStatus;
        });

        // Sort
        if (sortBy === 'duration') {
            filtered.sort((a, b) => b.duration - a.duration);
        } else if (sortBy === 'calories') {
            filtered.sort((a, b) => b.caloriesBurned - a.caloriesBurned);
        } else {
            filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        }

        this.renderWorkouts(filtered);
    },

    resetFilters() {
        document.getElementById('searchWorkout').value = '';
        document.getElementById('filterCategory').value = '';
        document.getElementById('filterDifficulty').value = '';
        document.getElementById('filterStatus').value = '';
        document.getElementById('sortBy').value = 'date';
        this.renderWorkouts(this.currentWorkouts);
    },

    openEditModal(id) {
        const workout = this.currentWorkouts.find(w => w.id === id);
        if (!workout) return;

        document.getElementById('editWorkoutId').value = workout.id;
        document.getElementById('editWorkoutName').value = workout.name;
        document.getElementById('editWorkoutCategory').value = workout.category;
        document.getElementById('editWorkoutDifficulty').value = workout.difficulty;
        document.getElementById('editWorkoutDuration').value = workout.duration;
        document.getElementById('editWorkoutCalories').value = workout.caloriesBurned;
        document.getElementById('editWorkoutEquipment').value = workout.equipment || '';
        document.getElementById('editWorkoutStatus').value = workout.status;

        const modal = new bootstrap.Modal(document.getElementById('editWorkoutModal'));
        modal.show();
    },

    initEventListeners() {
        // Add workout button
        document.getElementById('saveWorkoutBtn').addEventListener('click', () => {
            const name = document.getElementById('workoutName').value;
            const category = document.getElementById('workoutCategory').value;
            const difficulty = document.getElementById('workoutDifficulty').value;
            const duration = parseInt(document.getElementById('workoutDuration').value);
            const caloriesBurned = parseInt(document.getElementById('workoutCalories').value);
            const equipment = document.getElementById('workoutEquipment').value;

            if (!name || !category || !difficulty || !duration || !caloriesBurned) {
                UI.showToast('Please fill in all required fields', 'error');
                return;
            }

            const workout = {
                name,
                category,
                difficulty,
                duration,
                caloriesBurned,
                equipment,
                status: 'Planned'
            };

            this.addWorkout(workout);

            // Reset form and close modal
            document.getElementById('addWorkoutForm').reset();
            bootstrap.Modal.getInstance(document.getElementById('addWorkoutModal')).hide();
        });

        // Update workout button
        document.getElementById('updateWorkoutBtn').addEventListener('click', () => {
            const id = parseInt(document.getElementById('editWorkoutId').value);
            const name = document.getElementById('editWorkoutName').value;
            const category = document.getElementById('editWorkoutCategory').value;
            const difficulty = document.getElementById('editWorkoutDifficulty').value;
            const duration = parseInt(document.getElementById('editWorkoutDuration').value);
            const caloriesBurned = parseInt(document.getElementById('editWorkoutCalories').value);
            const equipment = document.getElementById('editWorkoutEquipment').value;
            const status = document.getElementById('editWorkoutStatus').value;

            if (!name || !category || !difficulty || !duration || !caloriesBurned) {
                UI.showToast('Please fill in all required fields', 'error');
                return;
            }

            const updatedWorkout = {
                name,
                category,
                difficulty,
                duration,
                caloriesBurned,
                equipment,
                status
            };

            this.updateWorkout(id, updatedWorkout);
            bootstrap.Modal.getInstance(document.getElementById('editWorkoutModal')).hide();
        });

        // Event delegation for workout actions
        document.getElementById('workoutsList').addEventListener('click', (e) => {
            const target = e.target;
            const button = target.closest('button');
            if (!button) return;

            const id = parseInt(button.dataset.id);

            if (button.classList.contains('edit-workout')) {
                this.openEditModal(id);
            } else if (button.classList.contains('delete-workout')) {
                this.deleteWorkout(id);
            } else if (button.classList.contains('complete-workout')) {
                this.completeWorkout(id);
            }
        });

        // Filters
        document.getElementById('searchWorkout').addEventListener('input', () => this.filterWorkouts());
        document.getElementById('filterCategory').addEventListener('change', () => this.filterWorkouts());
        document.getElementById('filterDifficulty').addEventListener('change', () => this.filterWorkouts());
        document.getElementById('filterStatus').addEventListener('change', () => this.filterWorkouts());
        document.getElementById('sortBy').addEventListener('change', () => this.filterWorkouts());
        document.getElementById('resetFilters').addEventListener('click', () => this.resetFilters());
    }
};

// Initialize workouts page when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Workouts.init();
});
