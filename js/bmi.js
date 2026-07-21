// BMI Calculator Page Management
const BMI = {
    init() {
        Storage.initializeDefaults();
        UI.initTheme();
        UI.initEventListeners();
        this.loadBMIHistory();
        this.initEventListeners();
    },

    calculateBMI(height, weight) {
        // BMI = weight (kg) / (height (m))^2
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        return parseFloat(bmi.toFixed(1));
    },

    getBMICategory(bmi) {
        if (bmi < 18.5) return { category: 'Underweight', color: 'warning' };
        if (bmi < 25) return { category: 'Normal', color: 'success' };
        if (bmi < 30) return { category: 'Overweight', color: 'warning' };
        return { category: 'Obese', color: 'danger' };
    },

    calculateHealthyRange(height) {
        const heightInMeters = height / 100;
        const minWeight = 18.5 * (heightInMeters * heightInMeters);
        const maxWeight = 24.9 * (heightInMeters * heightInMeters);
        return {
            min: parseFloat(minWeight.toFixed(1)),
            max: parseFloat(maxWeight.toFixed(1))
        };
    },

    displayResult(bmi, height, weight) {
        const category = this.getBMICategory(bmi);
        const healthyRange = this.calculateHealthyRange(height);

        // Show calculated result
        document.getElementById('bmiResult').style.display = 'none';
        document.getElementById('bmiCalculated').style.display = 'block';

        // Update values
        document.getElementById('bmiValue').textContent = bmi;
        document.getElementById('categoryText').textContent = category.category;
        document.getElementById('healthyRange').textContent = `${healthyRange.min} - ${healthyRange.max} kg`;

        // Update category badge
        const categoryEl = document.getElementById('bmiCategory');
        categoryEl.className = `bmi-category bg-${category.color}`;
        categoryEl.querySelector('span').textContent = category.category;

        // Update scale indicator
        this.updateBMIIndicator(bmi);

        // Save to history
        this.saveBMIRecord(bmi, height, weight, category.category);
    },

    updateBMIIndicator(bmi) {
        const indicator = document.getElementById('bmiIndicator');
        const maxBMI = 40;
        const percentage = Math.min((bmi / maxBMI) * 100, 100);
        indicator.style.left = `${percentage}%`;

        // Update color based on category
        const category = this.getBMICategory(bmi);
        indicator.style.backgroundColor = this.getCategoryColor(category.category);
    },

    getCategoryColor(category) {
        const colors = {
            'Underweight': '#f59e0b',
            'Normal': '#10b981',
            'Overweight': '#f59e0b',
            'Obese': '#ef4444'
        };
        return colors[category] || '#6b7280';
    },

    saveBMIRecord(bmi, height, weight, category) {
        const record = {
            bmi,
            height,
            weight,
            category
        };
        Storage.addBMIRecord(record);
        this.loadBMIHistory();

        // Also update weight history
        Storage.addWeightRecord(weight);
    },

    loadBMIHistory() {
        const history = Storage.getBMIHistory();
        const container = document.getElementById('bmiHistoryList');

        if (!container) return;

        if (history.length === 0) {
            container.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-clock-history display-4 text-muted"></i>
                    <p class="text-muted mt-3">No BMI history yet</p>
                </div>
            `;
            return;
        }

        // Sort by date (newest first)
        const sortedHistory = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));

        container.innerHTML = `
            <div class="table-responsive">
                <table class="table table-hover">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>BMI</th>
                            <th>Category</th>
                            <th>Weight</th>
                            <th>Height</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${sortedHistory.map(record => `
                            <tr>
                                <td>${new Date(record.date).toLocaleDateString()}</td>
                                <td><strong>${record.bmi}</strong></td>
                                <td><span class="badge bg-${this.getBMICategory(record.bmi).color}">${record.category}</span></td>
                                <td>${record.weight} kg</td>
                                <td>${record.height} cm</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    },

    initEventListeners() {
        document.getElementById('bmiForm').addEventListener('submit', (e) => {
            e.preventDefault();

            const height = parseFloat(document.getElementById('height').value);
            const weight = parseFloat(document.getElementById('weight').value);

            if (!height || !weight) {
                UI.showToast('Please enter valid height and weight', 'error');
                return;
            }

            const bmi = this.calculateBMI(height, weight);
            this.displayResult(bmi, height, weight);
            UI.showToast('BMI calculated successfully!', 'success');
        });
    }
};

// Initialize BMI page when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    BMI.init();
});
