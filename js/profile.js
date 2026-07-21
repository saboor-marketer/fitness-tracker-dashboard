// Profile Page Management
const Profile = {
    init() {
        Storage.initializeDefaults();
        UI.initTheme();
        UI.initEventListeners();
        this.loadProfile();
        this.loadStats();
        this.loadAchievements();
        this.initEventListeners();
    },

    loadProfile() {
        const profile = Storage.getUserProfile();
        
        document.getElementById('profileName').textContent = profile.name;
        document.getElementById('profileLevel').textContent = profile.fitnessLevel;
        document.getElementById('infoName').textContent = profile.name;
        document.getElementById('infoAge').textContent = profile.age;
        document.getElementById('infoHeight').textContent = `${profile.height} cm`;
        document.getElementById('infoWeight').textContent = `${profile.weight} kg`;
        document.getElementById('infoLevel').textContent = profile.fitnessLevel;
        document.getElementById('infoGoal').textContent = profile.targetGoal;
    },

    loadStats() {
        const workouts = Storage.getWorkouts();
        const goals = Storage.getGoals();
        const streak = Storage.getWorkoutStreak();
        
        const totalWorkouts = workouts.length;
        const totalCalories = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
        const completedGoals = goals.filter(g => (g.current / g.target) >= 1).length;
        
        document.getElementById('statWorkouts').textContent = totalWorkouts;
        document.getElementById('statCalories').textContent = totalCalories;
        document.getElementById('statGoals').textContent = completedGoals;
        document.getElementById('statStreak').textContent = streak.current;
    },

    loadAchievements() {
        const achievements = Storage.getAchievements();
        const badges = document.querySelectorAll('#profileAchievements .achievement-badge');
        
        badges.forEach(badge => {
            const achievementId = badge.dataset.achievement;
            if (achievements[achievementId]) {
                badge.classList.remove('locked');
            } else {
                badge.classList.add('locked');
            }
        });
    },

    updateProfile(profile) {
        Storage.updateUserProfile(profile);
        this.loadProfile();
        UI.showToast('Profile updated successfully!', 'success');
    },

    initEventListeners() {
        // Save profile button
        document.getElementById('saveProfileBtn').addEventListener('click', () => {
            const name = document.getElementById('editName').value;
            const age = parseInt(document.getElementById('editAge').value);
            const height = parseInt(document.getElementById('editHeight').value);
            const weight = parseInt(document.getElementById('editWeight').value);
            const fitnessLevel = document.getElementById('editLevel').value;
            const targetGoal = document.getElementById('editGoal').value;

            if (!name || !age || !height || !weight || !fitnessLevel || !targetGoal) {
                UI.showToast('Please fill in all fields', 'error');
                return;
            }

            const profile = {
                name,
                age,
                height,
                weight,
                fitnessLevel,
                targetGoal,
                profilePhoto: null
            };

            this.updateProfile(profile);
            bootstrap.Modal.getInstance(document.getElementById('editProfileModal')).hide();
        });

        // Pre-fill edit modal when opened
        document.getElementById('editProfileModal').addEventListener('show.bs.modal', () => {
            const profile = Storage.getUserProfile();
            document.getElementById('editName').value = profile.name;
            document.getElementById('editAge').value = profile.age;
            document.getElementById('editHeight').value = profile.height;
            document.getElementById('editWeight').value = profile.weight;
            document.getElementById('editLevel').value = profile.fitnessLevel;
            document.getElementById('editGoal').value = profile.targetGoal;
        });
    }
};

// Initialize profile page when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Profile.init();
});
