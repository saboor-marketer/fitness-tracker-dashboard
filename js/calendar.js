// Calendar Page Management
const Calendar = {
    currentDate: new Date(),
    selectedDate: null,
    workouts: [],

    init() {
        Storage.initializeDefaults();
        UI.initTheme();
        UI.initEventListeners();
        this.workouts = Storage.getWorkouts();
        this.renderCalendar();
        this.initEventListeners();
    },

    renderCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // Update month display
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                           'July', 'August', 'September', 'October', 'November', 'December'];
        document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;
        
        // Get first day of month and total days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();
        
        const calendarBody = document.getElementById('calendarBody');
        calendarBody.innerHTML = '';
        
        // Previous month days
        for (let i = firstDay - 1; i >= 0; i--) {
            const day = daysInPrevMonth - i;
            const dayEl = this.createDayElement(day, true);
            calendarBody.appendChild(dayEl);
        }
        
        // Current month days
        const today = new Date();
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const isToday = date.toDateString() === today.toDateString();
            const dayEl = this.createDayElement(day, false, isToday, date);
            calendarBody.appendChild(dayEl);
        }
        
        // Next month days
        const totalCells = firstDay + daysInMonth;
        const remainingCells = totalCells <= 35 ? 35 - totalCells : 42 - totalCells;
        for (let day = 1; day <= remainingCells; day++) {
            const dayEl = this.createDayElement(day, true);
            calendarBody.appendChild(dayEl);
        }
    },

    createDayElement(day, isOtherMonth, isToday = false, date = null) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        
        if (isOtherMonth) {
            dayEl.classList.add('other-month');
        }
        
        if (isToday) {
            dayEl.classList.add('today');
        }
        
        if (date) {
            const dayWorkouts = this.getWorkoutsForDate(date);
            if (dayWorkouts.length > 0) {
                const hasCompleted = dayWorkouts.some(w => w.status === 'Completed');
                const hasPlanned = dayWorkouts.some(w => w.status === 'Planned');
                
                if (hasCompleted) {
                    dayEl.classList.add('has-completed');
                } else if (hasPlanned) {
                    dayEl.classList.add('has-planned');
                }
                
                dayEl.dataset.date = date.toISOString();
                dayEl.addEventListener('click', () => this.selectDate(date));
            }
        }
        
        dayEl.innerHTML = `
            <span class="day-number">${day}</span>
            ${date && this.getWorkoutsForDate(date).length > 0 ? 
                `<span class="workout-indicator">${this.getWorkoutsForDate(date).length}</span>` : ''}
        `;
        
        return dayEl;
    },

    getWorkoutsForDate(date) {
        return this.workouts.filter(w => 
            new Date(w.date).toDateString() === date.toDateString()
        );
    },

    selectDate(date) {
        this.selectedDate = date;
        const dateStr = date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        document.getElementById('selectedDate').textContent = dateStr;
        
        const dayWorkouts = this.getWorkoutsForDate(date);
        this.renderDayWorkouts(dayWorkouts);
    },

    renderDayWorkouts(workouts) {
        const container = document.getElementById('dayWorkouts');
        
        if (workouts.length === 0) {
            container.innerHTML = `
                <div class="text-center py-3">
                    <i class="bi bi-calendar-x display-4 text-muted"></i>
                    <p class="text-muted mt-3">No workouts scheduled for this day</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = `
            <div class="row g-3">
                ${workouts.map(workout => `
                    <div class="col-md-6 col-lg-4">
                        <div class="workout-mini-card">
                            <div class="workout-mini-header">
                                <h6>${workout.name}</h6>
                                <span class="badge ${workout.status === 'Completed' ? 'bg-success' : 'bg-warning'}">
                                    ${workout.status}
                                </span>
                            </div>
                            <div class="workout-mini-details">
                                <span><i class="bi bi-clock"></i> ${workout.duration} min</span>
                                <span><i class="bi bi-fire"></i> ${workout.caloriesBurned} cal</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    prevMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.renderCalendar();
    },

    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.renderCalendar();
    },

    initEventListeners() {
        document.getElementById('prevMonth').addEventListener('click', () => this.prevMonth());
        document.getElementById('nextMonth').addEventListener('click', () => this.nextMonth());
    }
};

// Initialize calendar page when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Calendar.init();
});
