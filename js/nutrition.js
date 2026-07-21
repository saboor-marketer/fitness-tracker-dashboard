// Nutrition Page Management
const Nutrition = {
    currentNutrition: {},
    macroChart: null,

    init() {
        Storage.initializeDefaults();
        UI.initTheme();
        UI.initEventListeners();
        this.loadNutrition();
        this.initEventListeners();
        this.updateSummary();
        this.initMacroChart();
    },

    loadNutrition() {
        this.currentNutrition = Storage.getNutrition();
        this.renderNutrition(this.currentNutrition);
    },

    renderNutrition(nutrition) {
        const container = document.getElementById('nutritionList');
        if (!container) return;

        container.innerHTML = '';

        const mealTypes = ['breakfast', 'lunch', 'dinner', 'snacks'];
        const mealLabels = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
        const mealIcons = ['bi-cup-hot', 'bi-egg-fried', 'bi-basket', 'bi-cookie'];

        mealTypes.forEach((type, index) => {
            const meals = nutrition[type];
            const totalCalories = meals.reduce((sum, meal) => sum + (meal.calories || 0), 0);

            const section = document.createElement('div');
            section.className = 'nutrition-section fade-in';
            section.innerHTML = `
                <div class="section-header">
                    <div class="section-title">
                        <i class="bi ${mealIcons[index]}"></i>
                        <h5>${mealLabels[index]}</h5>
                    </div>
                    <div class="section-stats">
                        <span class="total-calories">${totalCalories} cal</span>
                        <span class="meal-count">${meals.length} meals</span>
                    </div>
                </div>
                <div class="meals-list" data-type="${type}">
                    ${meals.length === 0 ? '<p class="text-muted">No meals logged</p>' : ''}
                </div>
            `;
            container.appendChild(section);

            // Render individual meals
            const mealsList = section.querySelector('.meals-list');
            meals.forEach(meal => {
                const mealItem = document.createElement('div');
                mealItem.className = 'meal-item';
                mealItem.innerHTML = `
                    <div class="meal-info">
                        <div class="meal-name">${meal.name}</div>
                        <div class="meal-macros">
                            <span><i class="bi bi-fire"></i> ${meal.calories} cal</span>
                            ${meal.protein ? `<span><i class="bi bi-egg"></i> ${meal.protein}g protein</span>` : ''}
                            ${meal.carbs ? `<span><i class="bi bi-bread-slice"></i> ${meal.carbs}g carbs</span>` : ''}
                            ${meal.fat ? `<span><i class="bi bi-droplet"></i> ${meal.fat}g fat</span>` : ''}
                        </div>
                    </div>
                    <button class="btn btn-sm btn-outline-danger delete-meal" data-id="${meal.id}" data-type="${type}">
                        <i class="bi bi-trash"></i>
                    </button>
                `;
                mealsList.appendChild(mealItem);
            });
        });
    },

    updateSummary() {
        const total = UI.calculateTotalNutrition(this.currentNutrition);
        
        document.getElementById('totalCalories').textContent = total.calories;
        document.getElementById('totalProtein').innerHTML = `${total.protein}<span class="text-muted fs-6">g</span>`;
        document.getElementById('totalCarbs').innerHTML = `${total.carbs}<span class="text-muted fs-6">g</span>`;
        document.getElementById('totalFat').innerHTML = `${total.fat}<span class="text-muted fs-6">g</span>`;

        // Update macro chart
        this.updateMacroChart(total);
    },

    initMacroChart() {
        const ctx = document.getElementById('macroChart');
        if (!ctx) return;

        const total = UI.calculateTotalNutrition(this.currentNutrition);

        this.macroChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Protein', 'Carbs', 'Fat'],
                datasets: [{
                    data: [total.protein * 4, total.carbs * 4, total.fat * 9], // Convert to calories
                    backgroundColor: [
                        'rgba(79, 70, 229, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(245, 158, 11, 0.8)'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.raw || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                                return `${label}: ${percentage}%`;
                            }
                        }
                    }
                },
                cutout: '60%'
            }
        });
    },

    updateMacroChart(total) {
        if (!this.macroChart) return;

        this.macroChart.data.datasets[0].data = [total.protein * 4, total.carbs * 4, total.fat * 9];
        this.macroChart.update();
    },

    addMeal(meal) {
        const nutrition = Storage.addMeal(meal.type, meal);
        this.currentNutrition = nutrition;
        this.renderNutrition(nutrition);
        this.updateSummary();
        UI.showToast('Meal added successfully!', 'success');
    },

    deleteMeal(type, id) {
        const nutrition = this.currentNutrition;
        nutrition[type] = nutrition[type].filter(m => m.id !== id);
        Storage.set('nutrition', nutrition);
        this.currentNutrition = nutrition;
        this.renderNutrition(nutrition);
        this.updateSummary();
        UI.showToast('Meal deleted successfully!', 'success');
    },

    initEventListeners() {
        // Add meal button
        document.getElementById('saveMealBtn').addEventListener('click', () => {
            const type = document.getElementById('mealType').value;
            const name = document.getElementById('mealName').value;
            const calories = parseInt(document.getElementById('mealCalories').value);
            const protein = parseInt(document.getElementById('mealProtein').value) || 0;
            const carbs = parseInt(document.getElementById('mealCarbs').value) || 0;
            const fat = parseInt(document.getElementById('mealFat').value) || 0;

            if (!type || !name || !calories) {
                UI.showToast('Please fill in required fields', 'error');
                return;
            }

            const meal = {
                type,
                name,
                calories,
                protein,
                carbs,
                fat
            };

            this.addMeal(meal);

            // Reset form and close modal
            document.getElementById('addMealForm').reset();
            bootstrap.Modal.getInstance(document.getElementById('addMealModal')).hide();
        });

        // Event delegation for meal actions
        document.getElementById('nutritionList').addEventListener('click', (e) => {
            const target = e.target;
            const button = target.closest('button');
            if (!button) return;

            if (button.classList.contains('delete-meal')) {
                const type = button.dataset.type;
                const id = parseInt(button.dataset.id);
                this.deleteMeal(type, id);
            }
        });
    }
};

// Initialize nutrition page when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Nutrition.init();
});
