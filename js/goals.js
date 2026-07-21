// Goals Page Management
const Goals = {
    currentGoals: [],

    init() {
        Storage.initializeDefaults();
        UI.initTheme();
        UI.initEventListeners();
        this.loadGoals();
        this.initEventListeners();
        this.updateStats();
    },

    loadGoals() {
        this.currentGoals = Storage.getGoals();
        this.renderGoals(this.currentGoals);
    },

    renderGoals(goals) {
        const container = document.getElementById('goalsList');
        if (!container) return;

        container.innerHTML = '';

        if (goals.length === 0) {
            container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-bullseye display-4 text-muted"></i>
                    <p class="text-muted mt-3">No goals yet. Set your first fitness goal!</p>
                </div>
            `;
            return;
        }

        goals.forEach(goal => {
            const progress = Math.min((goal.current / goal.target) * 100, 100);
            const isCompleted = progress >= 100;
            const daysRemaining = this.getDaysRemaining(goal.deadline);

            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6';
            col.innerHTML = `
                <div class="goal-card fade-in" data-id="${goal.id}">
                    <div class="goal-header">
                        <div class="goal-info">
                            <h5 class="goal-name">${goal.name}</h5>
                            <span class="badge bg-${this.getCategoryColor(goal.category)}">${goal.category}</span>
                        </div>
                        <div class="goal-status">
                            <span class="badge ${isCompleted ? 'bg-success' : 'bg-primary'}">
                                ${isCompleted ? 'Completed' : 'In Progress'}
                            </span>
                        </div>
                    </div>
                    <div class="goal-progress">
                        <div class="progress">
                            <div class="progress-bar ${isCompleted ? 'bg-success' : 'bg-primary'}" style="width: ${progress}%"></div>
                        </div>
                        <div class="progress-text">
                            <span>${goal.current} / ${goal.target} ${goal.unit}</span>
                            <span>${Math.round(progress)}%</span>
                        </div>
                    </div>
                    <div class="goal-deadline">
                        <i class="bi bi-calendar"></i>
                        <span>Deadline: ${new Date(goal.deadline).toLocaleDateString()}</span>
                        <span class="days-remaining ${daysRemaining < 0 ? 'text-danger' : daysRemaining < 7 ? 'text-warning' : 'text-success'}">
                            (${daysRemaining < 0 ? 'Overdue' : daysRemaining + ' days left'})
                        </span>
                    </div>
                    <div class="goal-actions">
                        <button class="btn btn-sm btn-primary update-goal" data-id="${goal.id}" ${isCompleted ? 'disabled' : ''}>
                            <i class="bi bi-plus"></i> Update Progress
                        </button>
                        <button class="btn btn-sm btn-outline-danger delete-goal" data-id="${goal.id}">
                            <i class="bi bi-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(col);
        });
    },

    updateStats() {
        const goals = this.currentGoals;
        
        const totalGoals = goals.length;
        const completedGoals = goals.filter(g => (g.current / g.target) >= 1).length;
        const inProgressGoals = totalGoals - completedGoals;
        const avgProgress = totalGoals > 0 
            ? Math.round(goals.reduce((sum, g) => sum + Math.min((g.current / g.target) * 100, 100), 0) / totalGoals)
            : 0;

        document.getElementById('totalGoals').textContent = totalGoals;
        document.getElementById('completedGoals').textContent = completedGoals;
        document.getElementById('inProgressGoals').textContent = inProgressGoals;
        document.getElementById('avgProgress').textContent = avgProgress + '%';
    },

    getDaysRemaining(deadline) {
        const today = new Date();
        const deadlineDate = new Date(deadline);
        const diffTime = deadlineDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    },

    getCategoryColor(category) {
        const colors = {
            'weight': 'primary',
            'cardio': 'danger',
            'strength': 'success',
            'nutrition': 'warning',
            'habit': 'info'
        };
        return colors[category] || 'secondary';
    },

    addGoal(goal) {
        const newGoal = Storage.addGoal(goal);
        this.loadGoals();
        this.updateStats();
        UI.showToast('Goal added successfully!', 'success');
    },

    updateGoalProgress(id, current) {
        const goal = this.currentGoals.find(g => g.id === id);
        if (!goal) return;

        const updatedGoal = { ...goal, current: parseInt(current) };
        Storage.updateGoal(id, updatedGoal);
        this.loadGoals();
        this.updateStats();
        UI.showToast('Progress updated successfully!', 'success');

        // Check if goal is completed
        if (updatedGoal.current >= updatedGoal.target) {
            UI.showToast('🎉 Goal completed! Congratulations!', 'success');
        }
    },

    deleteGoal(id) {
        if (confirm('Are you sure you want to delete this goal?')) {
            Storage.deleteGoal(id);
            this.loadGoals();
            this.updateStats();
            UI.showToast('Goal deleted successfully!', 'success');
        }
    },

    openUpdateProgressModal(id) {
        const goal = this.currentGoals.find(g => g.id === id);
        if (!goal) return;

        document.getElementById('updateGoalId').value = goal.id;
        document.getElementById('currentProgress').value = goal.current;
        document.getElementById('progressUnit').textContent = `Unit: ${goal.unit}`;

        const modal = new bootstrap.Modal(document.getElementById('updateProgressModal'));
        modal.show();
    },

    initEventListeners() {
        // Add goal button
        document.getElementById('saveGoalBtn').addEventListener('click', () => {
            const name = document.getElementById('goalName').value;
            const target = parseInt(document.getElementById('goalTarget').value);
            const unit = document.getElementById('goalUnit').value;
            const deadline = document.getElementById('goalDeadline').value;
            const category = document.getElementById('goalCategory').value;

            if (!name || !target || !unit || !deadline || !category) {
                UI.showToast('Please fill in all fields', 'error');
                return;
            }

            const goal = {
                name,
                target,
                unit,
                deadline,
                category,
                current: 0
            };

            this.addGoal(goal);

            // Reset form and close modal
            document.getElementById('addGoalForm').reset();
            bootstrap.Modal.getInstance(document.getElementById('addGoalModal')).hide();
        });

        // Update progress button
        document.getElementById('updateProgressBtn').addEventListener('click', () => {
            const id = parseInt(document.getElementById('updateGoalId').value);
            const current = document.getElementById('currentProgress').value;

            if (!current) {
                UI.showToast('Please enter current progress', 'error');
                return;
            }

            this.updateGoalProgress(id, current);
            bootstrap.Modal.getInstance(document.getElementById('updateProgressModal')).hide();
        });

        // Event delegation for goal actions
        document.getElementById('goalsList').addEventListener('click', (e) => {
            const target = e.target;
            const button = target.closest('button');
            if (!button) return;

            const id = parseInt(button.dataset.id);

            if (button.classList.contains('update-goal')) {
                this.openUpdateProgressModal(id);
            } else if (button.classList.contains('delete-goal')) {
                this.deleteGoal(id);
            }
        });
    }
};

// Initialize goals page when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Goals.init();
});
