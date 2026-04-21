# Period Tracking Web App

A modern, responsive period tracking application built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Authentication**: Mock login system with form validation
- **Dashboard**: Overview of cycle status, next period prediction, and recent symptoms
- **Cycle Calendar**: Interactive calendar to mark period days, view predictions, and fertility windows
- **Symptoms Tracker**: Log daily symptoms with notes
- **AI Chatbot**: Interactive chat interface for period-related questions
- **Analytics**: Visual insights with charts showing cycle trends, symptom frequency, and mood patterns

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Charting library
- **Context API** - State management

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Card.jsx
│   ├── ChatContainer.jsx
│   ├── ChatInput.jsx
│   ├── ChatMessage.jsx
│   ├── CycleProgress.jsx
│   ├── CycleStatusCard.jsx
│   ├── NextPeriodCard.jsx
│   └── RecentSymptoms.jsx
├── pages/           # Page components
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Calendar.jsx
│   ├── Symptoms.jsx
│   ├── Chat.jsx
│   └── Analytics.jsx
├── context/         # Context providers
│   ├── AuthContext.jsx
│   ├── CycleContext.jsx
│   └── SymptomsContext.jsx
├── hooks/           # Custom React hooks
│   ├── useChat.js
│   └── useForm.js
├── layouts/         # Layout components
│   └── DashboardLayout.jsx
├── services/        # Mock data and services
│   └── mockData.js
├── utils/           # Utility functions
│   ├── cycleCalculations.js
│   └── validation.js
├── App.jsx          # Main app component
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd CycleTracking
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🔐 Login Credentials

This is a mock authentication system. Use any email and password (minimum 6 characters) to log in.

Example:
- Email: `user@example.com`
- Password: `password123`

## 📱 Features Overview

### Dashboard
- Current cycle day and phase
- Next period prediction
- Cycle progress visualization
- Recent symptoms summary
- Quick statistics

### Cycle Calendar
- Interactive monthly calendar
- Click to mark period days (red)
- Predicted period days (pink)
- Fertility window (green)
- Navigate between months

### Symptoms Tracker
- Select from 7 common symptoms
- Add custom notes
- View symptom history
- Track patterns over time

### AI Chat
- Ask questions about menstrual health
- Get instant responses
- ChatGPT-like interface
- Context-aware answers

### Analytics
- Cycle length trend (Line chart)
- Symptom frequency (Bar chart)
- Mood distribution (Pie chart)
- Health insights and recommendations

## 🎨 Color Scheme

- Primary: `#EC4899` (Pink)
- Secondary: `#8B5CF6` (Purple)
- Period Days: Red
- Predicted Period: Pink
- Fertility Window: Green

## 🔧 Customization

### Modify Mock Data

Edit `src/services/mockData.js` to change:
- Initial cycle data
- Symptom history
- Chat responses
- Analytics data

### Adjust Cycle Calculations

Edit `src/utils/cycleCalculations.js` to modify:
- Cycle day calculations
- Period predictions
- Fertility window logic

### Update Styling

Tailwind configuration is in `tailwind.config.js`. Modify colors, spacing, and other design tokens.

## 📊 Mock Data

The app uses mock data for demonstration:
- Last period start: January 15, 2024
- Average cycle length: 28 days
- Period length: 5 days
- Pre-populated symptoms and analytics

## 🌐 Routing

- `/login` - Authentication page
- `/dashboard` - Main dashboard
- `/calendar` - Cycle calendar
- `/symptoms` - Symptom tracker
- `/chat` - AI chatbot
- `/analytics` - Health analytics

## 🔒 Protected Routes

All routes except `/login` are protected and require authentication.

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Mobile bottom navigation
- Desktop sidebar navigation
- Optimized for all screen sizes

## 🚀 Future Enhancements

- Backend API integration
- User registration
- Data persistence
- Export data functionality
- Notifications and reminders
- Multiple user profiles
- Advanced analytics
- Integration with health apps

## 📄 License

This project is open source and available for educational purposes.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions or issues, please open an issue in the repository.

---

Built with ❤️ using React and Vite
