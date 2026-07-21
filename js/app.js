// Main Application
const App = {
    init() {
        // Initialize storage with default data
        Storage.initializeDefaults();
        
        // Initialize UI
        UI.initTheme();
        UI.initEventListeners();
        UI.updateUserName();
        UI.updateDashboardStats();
        UI.updateAchievements();
        
        // Initialize charts
        if (typeof Charts !== 'undefined') {
            Charts.initDashboardCharts();
        }
        
        // Check for achievements
        UI.checkAchievements();
        
        console.log('Fitness Tracker Dashboard initialized');
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
