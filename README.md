# Fitness Tracker Dashboard

A comprehensive fitness tracking application built with HTML5, CSS3, JavaScript (ES6), Bootstrap 5, and Chart.js. This dashboard helps users manage workout plans, monitor progress, calculate BMI, track calories, and achieve fitness goals through a clean and interactive interface.

## 🚀 Features

### 📊 Dashboard
- **Summary Cards**: Display calories burned, workouts completed, active goals, workout time, current weight, and daily water intake
- **Interactive Charts**: Weekly calories burned, workout progress, weight progress, and monthly activity charts powered by Chart.js
- **Achievements System**: Track and display fitness achievements
- **Quick Actions**: Fast access to add workouts, set goals, log meals, and calculate BMI

### 🏋️ Workout Planner
- Add, edit, and delete workouts
- Track workout details: name, category, difficulty, duration, calories burned, equipment
- Mark workouts as completed
- Filter and sort workouts by category, difficulty, status, duration, and calories
- Search functionality

### 🎯 Fitness Goals
- Create and manage fitness goals
- Track progress with visual progress bars
- Set deadlines and track days remaining
- Categories: weight, cardio, strength, nutrition, habits
- Update progress easily

### ⚖️ BMI Calculator
- Calculate BMI with height and weight inputs
- Display BMI category (Underweight, Normal, Overweight, Obese)
- Show healthy weight range
- Visual BMI scale with indicator
- BMI history tracking

### 🍎 Nutrition Tracker
- Log meals for breakfast, lunch, dinner, and snacks
- Track calories, protein, carbohydrates, and fat
- Macro distribution chart
- Daily nutrition summary

### 💧 Water Intake Tracker
- Add water intake with one click
- Daily goal tracking
- Progress indicator
- Automatic daily reset

### 📅 Workout Calendar
- Monthly calendar view
- Visual indicators for completed and planned workouts
- Click on days to view workout details
- Navigate between months

### 👤 User Profile
- Personal information management
- Fitness level and target goal settings
- Profile statistics overview
- Achievement display

### 🌟 Bonus Features
- **Dark/Light Mode**: Toggle between themes
- **Workout Streak Counter**: Track consecutive workout days
- **Local Storage**: All data persists in browser storage
- **Responsive Design**: Mobile-friendly interface
- **Toast Notifications**: User feedback for actions

## 🛠️ Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables
- **JavaScript (ES6)**: Modular JavaScript architecture
- **Bootstrap 5**: UI framework
- **Chart.js**: Data visualization
- **Bootstrap Icons**: Icon library
- **Local Storage API**: Data persistence

## 📁 Project Structure

```
fitness-tracker-dashboard/
│
├── index.html              # Dashboard page
├── workouts.html           # Workout planner page
├── goals.html              # Fitness goals page
├── nutrition.html          # Nutrition tracker page
├── bmi.html                # BMI calculator page
├── calendar.html           # Workout calendar page
├── profile.html            # User profile page
│
├── css/
│   ├── style.css           # Global styles
│   ├── dashboard.css       # Dashboard-specific styles
│   └── responsive.css      # Responsive design
│
├── js/
│   ├── app.js              # Main application initialization
│   ├── storage.js          # Local storage management
│   ├── ui.js               # UI utilities and helpers
│   ├── charts.js           # Chart.js integration
│   ├── workouts.js         # Workout planner logic
│   ├── goals.js            # Goals management logic
│   ├── nutrition.js        # Nutrition tracker logic
│   ├── bmi.js              # BMI calculator logic
│   ├── calendar.js         # Calendar functionality
│   └── profile.js          # Profile management logic
│
├── assets/
│   ├── images/             # Image assets
│   ├── icons/              # Icon assets
│   └── avatars/            # Avatar images
│
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs directly in the browser

### Installation

1. Clone or download the project:
```bash
git clone <repository-url>
cd fitness-tracker-dashboard
```

2. Open `index.html` in your web browser:
```bash
# Simply double-click index.html or use a local server
python -m http.server 8000
# Then visit http://localhost:8000
```

3. Start tracking your fitness journey!

## 📖 Usage Guide

### Dashboard
- View your daily fitness summary at a glance
- Check your progress on interactive charts
- Use quick actions to navigate to other features
- Toggle dark/light mode from the sidebar

### Workouts
- Click "Add Workout" to create a new workout
- Fill in workout details (name, category, difficulty, duration, calories, equipment)
- Use filters to find specific workouts
- Mark workouts as completed to track progress
- Edit or delete workouts as needed

### Goals
- Click "Add Goal" to set a new fitness goal
- Specify target, unit, deadline, and category
- Update progress regularly to track achievements
- View deadline countdown

### Nutrition
- Log meals for each meal type
- Enter calories and macro nutrients (protein, carbs, fat)
- View daily nutrition summary and macro distribution

### BMI Calculator
- Enter your height (cm) and weight (kg)
- Click "Calculate BMI" to see your results
- View your BMI category and healthy weight range
- History is automatically saved

### Calendar
- Navigate between months using arrow buttons
- Click on days with workouts to view details
- Green indicator = completed workout
- Orange indicator = planned workout

### Profile
- View your personal information and fitness stats
- Click "Edit Profile" to update your details
- Track your achievements and overall progress

## 💾 Data Storage

All data is stored locally in the browser using the Local Storage API:
- Workouts
- Goals
- Nutrition logs
- BMI history
- Water intake
- User profile
- Achievements
- Theme preference
- Workout streak

**Note**: Clearing browser data will reset all stored information.

## 🎨 Customization

### Theme Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #10b981;
    --accent-color: #f59e0b;
    /* ... more variables */
}
```

### Adding New Features
The modular JavaScript structure makes it easy to add new features:
1. Create a new HTML page following the existing template
2. Add corresponding CSS styles in `dashboard.css`
3. Create a new JavaScript file in the `js/` folder
4. Initialize your module in the main app or page-specific script

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔮 Future Enhancements

- User authentication and cloud sync
- Social features and sharing
- More workout templates
- Integration with fitness apps/devices
- Advanced analytics and reports
- Workout timer functionality
- Export data to CSV/PDF

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Development

### JavaScript Concepts Practiced
- CRUD Operations
- DOM Manipulation
- Form Validation
- Local Storage API
- Chart.js Integration
- Dynamic Rendering
- Event Delegation
- BMI Calculations
- Progress Tracking
- Modular JavaScript Architecture

### Key Modules

**Storage Module** (`js/storage.js`)
- Handles all local storage operations
- Provides CRUD methods for all data types
- Initializes default data

**UI Module** (`js/ui.js`)
- Toast notifications
- Theme toggling
- Sidebar management
- Common UI helpers

**Charts Module** (`js/charts.js`)
- Chart.js integration
- Dynamic chart updates
- Data visualization

## 🐛 Known Issues

- Calendar may not display correctly on very small screens (< 320px)
- Local storage has a limit of ~5MB per domain
- Charts may need manual refresh after data updates

## 📞 Support

For issues, questions, or contributions, please refer to the project repository.

---

**Built with ❤️ for fitness enthusiasts**
