// Chart Management with Chart.js
const Charts = {
    caloriesChart: null,
    workoutProgressChart: null,
    weightChart: null,
    activityChart: null,

    // Initialize all dashboard charts
    initDashboardCharts() {
        this.initCaloriesChart();
        this.initWorkoutProgressChart();
        this.initWeightChart();
        this.initActivityChart();
    },

    // Weekly Calories Burned Chart
    initCaloriesChart() {
        const ctx = document.getElementById('caloriesChart');
        if (!ctx) return;

        const workouts = Storage.getWorkouts();
        const caloriesHistory = Storage.getCaloriesHistory();
        
        // Get last 7 days data
        const labels = [];
        const data = [];
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            labels.push(days[date.getDay()]);
            
            // Calculate calories for this day
            const dayWorkouts = workouts.filter(w => 
                new Date(w.date).toDateString() === date.toDateString() && w.status === 'Completed'
            );
            const dayCalories = dayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
            data.push(dayCalories);
        }

        if (this.caloriesChart) {
            this.caloriesChart.destroy();
        }

        this.caloriesChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Calories Burned',
                    data: data,
                    backgroundColor: 'rgba(79, 70, 229, 0.8)',
                    borderColor: 'rgba(79, 70, 229, 1)',
                    borderWidth: 1,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    },

    // Workout Progress Chart
    initWorkoutProgressChart() {
        const ctx = document.getElementById('workoutProgressChart');
        if (!ctx) return;

        const workouts = Storage.getWorkouts();
        
        // Count workouts by category
        const categories = {};
        workouts.forEach(w => {
            if (w.status === 'Completed') {
                categories[w.category] = (categories[w.category] || 0) + 1;
            }
        });

        const labels = Object.keys(categories);
        const data = Object.values(categories);
        const colors = [
            'rgba(79, 70, 229, 0.8)',
            'rgba(239, 68, 68, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(245, 158, 11, 0.8)'
        ];

        if (this.workoutProgressChart) {
            this.workoutProgressChart.destroy();
        }

        this.workoutProgressChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels.length ? labels : ['No Data'],
                datasets: [{
                    data: data.length ? data : [1],
                    backgroundColor: data.length ? colors : ['rgba(200, 200, 200, 0.3)'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                cutout: '60%'
            }
        });
    },

    // Weight Progress Chart
    initWeightChart() {
        const ctx = document.getElementById('weightChart');
        if (!ctx) return;

        const weightHistory = Storage.getWeightHistory();
        const profile = Storage.getUserProfile();
        
        // Get last 30 days or all available data
        const recentHistory = weightHistory.slice(-30);
        
        const labels = recentHistory.map(record => {
            const date = new Date(record.date);
            return `${date.getMonth() + 1}/${date.getDate()}`;
        });
        
        const data = recentHistory.map(record => record.weight);
        
        // Add current weight if no history
        if (data.length === 0) {
            labels.push('Today');
            data.push(profile.weight);
        }

        if (this.weightChart) {
            this.weightChart.destroy();
        }

        this.weightChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Weight (kg)',
                    data: data,
                    borderColor: 'rgba(16, 185, 129, 1)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: 'rgba(16, 185, 129, 1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    },

    // Monthly Activity Chart
    initActivityChart() {
        const ctx = document.getElementById('activityChart');
        if (!ctx) return;

        const workouts = Storage.getWorkouts();
        
        // Get last 4 weeks data
        const labels = [];
        const data = [];
        
        for (let i = 3; i >= 0; i--) {
            const weekStart = new Date();
            weekStart.setDate(weekStart.getDate() - (i * 7) - 6);
            const weekEnd = new Date();
            weekEnd.setDate(weekEnd.getDate() - (i * 7));
            
            labels.push(`Week ${4 - i}`);
            
            // Count workouts in this week
            const weekWorkouts = workouts.filter(w => {
                const workoutDate = new Date(w.date);
                return workoutDate >= weekStart && workoutDate <= weekEnd && w.status === 'Completed';
            });
            
            data.push(weekWorkouts.length);
        }

        if (this.activityChart) {
            this.activityChart.destroy();
        }

        this.activityChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Workouts Completed',
                    data: data,
                    borderColor: 'rgba(245, 158, 11, 1)',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointBackgroundColor: 'rgba(245, 158, 11, 1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    },

    // Update all charts
    updateAllCharts() {
        this.initCaloriesChart();
        this.initWorkoutProgressChart();
        this.initWeightChart();
        this.initActivityChart();
    }
};
