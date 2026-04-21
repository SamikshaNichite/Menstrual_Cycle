# Period Tracking Web App - Complete Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Complete Folder Structure](#complete-folder-structure)
3. [Component Architecture](#component-architecture)
4. [State Management](#state-management)
5. [Routing Structure](#routing-structure)
6. [UI Screenshots & Layout](#ui-screenshots--layout)
7. [Installation & Setup](#installation--setup)
8. [Features Breakdown](#features-breakdown)

---

## 🎯 Project Overview

A production-ready, frontend-only Period Tracking Web Application built with modern React ecosystem. The app provides comprehensive menstrual cycle tracking, symptom logging, AI-powered chat assistance, and visual analytics.

### Tech Stack
- **React 18.2.0** - Component-based UI
- **Vite 5.0.8** - Lightning-fast build tool
- **React Router 6.20.0** - Client-side routing
- **Tailwind CSS 3.3.6** - Utility-first styling
- **Recharts 2.10.3** - Data visualization
- **Context API** - Global state management

---

## 📁 Complete Folder Structure

```
CycleTracking/
│
├── src/
│   ├── components/              # Reusable UI Components
│   │   ├── Card.jsx            # Generic card wrapper
│   │   ├── ChatContainer.jsx   # Chat messages container
│   │   ├── ChatInput.jsx       # Chat input field
│   │   ├── ChatMessage.jsx     # Individual chat message
│   │   ├── CycleProgress.jsx   # Progress bar component
│   │   ├── CycleStatusCard.jsx # Current cycle status
│   │   ├── NextPeriodCard.jsx  # Next period prediction
│   │   └── RecentSymptoms.jsx  # Recent symptoms list
│   │
│   ├── pages/                   # Page Components
│   │   ├── Login.jsx           # Authentication page
│   │   ├── Dashboard.jsx       # Main dashboard
│   │   ├── Calendar.jsx        # Cycle calendar
│   │   ├── Symptoms.jsx        # Symptom tracker
│   │   ├── Chat.jsx            # AI chatbot
│   │   └── Analytics.jsx       # Charts & insights
│   │
│   ├── context/                 # Context Providers
│   │   ├── AuthContext.jsx     # User authentication
│   │   ├── CycleContext.jsx    # Cycle data management
│   │   └── SymptomsContext.jsx # Symptoms tracking
│   │
│   ├── hooks/                   # Custom React Hooks
│   │   ├── useChat.js          # Chat functionality
│   │   └── useForm.js          # Form handling
│   │
│   ├── layouts/                 # Layout Components
│   │   └── DashboardLayout.jsx # Main app layout
│   │
│   ├── services/                # Data Services
│   │   └── mockData.js         # Mock data & responses
│   │
│   ├── utils/                   # Utility Functions
│   │   ├── cycleCalculations.js # Cycle math functions
│   │   └── validation.js        # Form validation
│   │
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
│
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation
```

---

## 🏗️ Component Architecture

### Page Components

#### 1. **Login.jsx**
- Email/password form with validation
- Mock authentication
- Redirects to dashboard on success
- Uses `useForm` hook and `validateForm` utility

#### 2. **Dashboard.jsx**
- Displays 4 main cards:
  - CycleStatusCard (current day & phase)
  - NextPeriodCard (prediction)
  - CycleProgress (visual progress bar)
  - RecentSymptoms (last 3 entries)
- Quick stats section
- Responsive grid layout

#### 3. **Calendar.jsx**
- Custom calendar grid implementation
- Month navigation (prev/next)
- Click to toggle period days
- Color-coded indicators:
  - Red: Actual period days
  - Pink: Predicted period
  - Green: Fertility window
- Legend for color meanings

#### 4. **Symptoms.jsx**
- Checkbox grid for 7 symptoms
- Notes textarea
- Save functionality
- Symptom history list
- Date-organized display

#### 5. **Chat.jsx**
- ChatGPT-like interface
- Message history
- Auto-scroll to latest message
- Mock AI responses based on keywords
- Timestamp display

#### 6. **Analytics.jsx**
- 3 Recharts visualizations:
  - Line Chart: Cycle length trend
  - Bar Chart: Symptom frequency
  - Pie Chart: Mood distribution
- Health insights cards
- Responsive chart containers

### Reusable Components

#### **Card.jsx**
```jsx
// Generic wrapper for consistent styling
<Card className="custom-class">
  {children}
</Card>
```

#### **CycleStatusCard.jsx**
- Shows current cycle day
- Displays phase (Menstrual/Follicular/Ovulation/Luteal)
- Color-coded phase indicator

#### **NextPeriodCard.jsx**
- Calculates days until next period
- Shows predicted date
- Large, readable display

#### **CycleProgress.jsx**
- Animated progress bar
- Percentage display
- Day 1 to Day X labels

#### **RecentSymptoms.jsx**
- Lists last 3 symptom entries
- Date, symptoms, and notes
- Pill-style symptom tags

#### **ChatContainer.jsx**
- Scrollable message list
- Auto-scroll to bottom
- Maps through messages

#### **ChatMessage.jsx**
- User vs AI styling
- Timestamp display
- Responsive bubble design

#### **ChatInput.jsx**
- Text input field
- Send button
- Form submission handling

---

## 🔄 State Management

### Context Providers

#### **AuthContext**
```javascript
State:
- user: { email, name } | null

Methods:
- login(email, password) → boolean
- logout() → void
```

#### **CycleContext**
```javascript
State:
- cycleData: { lastPeriodStart, averageCycleLength, periodLength }
- periodDays: string[] (ISO date strings)
- currentCycleDay: number
- nextPeriod: Date
- fertilityWindow: { start, end, ovulation }

Methods:
- addPeriodDay(date) → void
- removePeriodDay(date) → void
```

#### **SymptomsContext**
```javascript
State:
- symptoms: Array<{ id, date, symptoms[], notes }>

Methods:
- addSymptom(symptomData) → void
- getTodaySymptoms() → object | undefined
```

---

## 🛣️ Routing Structure

```javascript
/login                    → Login Page (Public)
/                        → Redirect to /dashboard
/dashboard               → Dashboard (Protected)
/calendar                → Calendar (Protected)
/symptoms                → Symptoms Tracker (Protected)
/chat                    → AI Chat (Protected)
/analytics               → Analytics (Protected)
```

**Protected Route Logic:**
- Checks if user exists in AuthContext
- Redirects to /login if not authenticated
- Wraps all dashboard routes

---

## 🎨 UI Screenshots & Layout

### Layout Structure

```
┌─────────────────────────────────────────────────┐
│  Sidebar (Desktop)    │  Top Navbar             │
│  ┌──────────────┐    │  ┌──────────────────┐  │
│  │ Cycle Tracker│    │  │ Page Title | User│  │
│  ├──────────────┤    │  └──────────────────┘  │
│  │ 📊 Dashboard │    │                         │
│  │ 📅 Calendar  │    │  Main Content Area      │
│  │ 📝 Symptoms  │    │  ┌──────────────────┐  │
│  │ 💬 AI Chat   │    │  │                  │  │
│  │ 📈 Analytics │    │  │   Page Content   │  │
│  └──────────────┘    │  │                  │  │
│                       │  └──────────────────┘  │
└─────────────────────────────────────────────────┘
```

### Mobile Layout

```
┌─────────────────────┐
│   Top Navbar        │
├─────────────────────┤
│                     │
│   Main Content      │
│                     │
├─────────────────────┤
│ 📊 📅 📝 💬 📈     │ ← Bottom Nav
└─────────────────────┘
```

### Color Palette

```css
Primary Pink:    #EC4899
Secondary Purple: #8B5CF6
Period Red:      bg-red-500
Predicted Pink:  bg-pink-300
Fertility Green: bg-green-400
Background:      bg-gray-50
Cards:           bg-white
```

### Dashboard Layout
```
┌──────────────┬──────────────┬──────────────┐
│ Cycle Status │ Next Period  │ Cycle        │
│ Card         │ Card         │ Progress     │
├──────────────┴──────────────┼──────────────┤
│ Recent Symptoms              │ Quick Stats  │
└──────────────────────────────┴──────────────┘
```

### Calendar Layout
```
┌─────────────────────────────────────────┐
│  ← Prev    January 2024    Next →      │
├─────────────────────────────────────────┤
│ Sun Mon Tue Wed Thu Fri Sat             │
│  1   2   3   4   5   6   7              │
│  8   9  10  11  12  13  14              │
│ 15  16  17  18  19  20  21              │
│ 22  23  24  25  26  27  28              │
│ 29  30  31                              │
├─────────────────────────────────────────┤
│ 🔴 Period  🌸 Predicted  🟢 Fertile    │
└─────────────────────────────────────────┘
```

---

## 🚀 Installation & Setup

### Step 1: Install Dependencies
```bash
cd d:\React\CycleTracking
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to: `http://localhost:5173`

### Step 4: Login
Use any email and password (min 6 characters):
- Email: `test@example.com`
- Password: `password`

---

## ✨ Features Breakdown

### 1. Authentication
- ✅ Email/password validation
- ✅ Mock login (no backend)
- ✅ User stored in context
- ✅ Protected routes
- ✅ Logout functionality

### 2. Dashboard
- ✅ Current cycle day display
- ✅ Phase identification (4 phases)
- ✅ Next period prediction
- ✅ Cycle progress visualization
- ✅ Recent symptoms (last 3)
- ✅ Quick statistics cards

### 3. Cycle Calendar
- ✅ Custom calendar grid
- ✅ Month navigation
- ✅ Click to mark period days
- ✅ Predicted period highlighting
- ✅ Fertility window display
- ✅ Color-coded legend
- ✅ Responsive design

### 4. Symptoms Tracker
- ✅ 7 predefined symptoms
- ✅ Checkbox selection
- ✅ Notes textarea
- ✅ Save functionality
- ✅ Symptom history
- ✅ Date-organized display

### 5. AI Chatbot
- ✅ ChatGPT-like UI
- ✅ Message history
- ✅ User/AI message distinction
- ✅ Auto-scroll
- ✅ Keyword-based responses
- ✅ Timestamp display

### 6. Analytics
- ✅ Line chart (cycle trends)
- ✅ Bar chart (symptom frequency)
- ✅ Pie chart (mood distribution)
- ✅ Health insights cards
- ✅ Responsive charts

### 7. General Features
- ✅ Fully responsive design
- ✅ Mobile bottom navigation
- ✅ Desktop sidebar navigation
- ✅ Context API state management
- ✅ Custom hooks
- ✅ Utility functions
- ✅ Mock data
- ✅ Clean, modular code

---

## 🔧 Customization Guide

### Change Cycle Calculations
Edit `src/utils/cycleCalculations.js`:
```javascript
export const calculateNextPeriod = (lastPeriodStart, cycleLength) => {
  // Modify logic here
}
```

### Update Mock Data
Edit `src/services/mockData.js`:
```javascript
export const mockCycleData = {
  lastPeriodStart: '2024-01-15', // Change date
  averageCycleLength: 28,        // Change length
  // ...
}
```

### Modify Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#EC4899',    // Change primary color
      secondary: '#8B5CF6',  // Change secondary color
    }
  }
}
```

### Add New Symptoms
Edit `src/services/mockData.js`:
```javascript
export const symptomsList = [
  'Cramps',
  'Headache',
  'Your New Symptom', // Add here
  // ...
]
```

---

## 📊 Mock Data Structure

### Cycle Data
```javascript
{
  lastPeriodStart: '2024-01-15',
  averageCycleLength: 28,
  periodLength: 5,
  periodDays: ['2024-01-15', '2024-01-16', ...]
}
```

### Symptoms Data
```javascript
[
  {
    id: 1,
    date: '2024-01-20',
    symptoms: ['Cramps', 'Fatigue'],
    notes: 'Mild discomfort'
  }
]
```

### Analytics Data
```javascript
{
  cycleLengths: [{ month: 'Jan', length: 28 }, ...],
  symptomFrequency: [{ name: 'Cramps', count: 12 }, ...],
  moodTrends: [{ name: 'Happy', value: 35 }, ...]
}
```

---

## 🎯 Key Algorithms

### Cycle Day Calculation
```javascript
Days since last period start = Today - Last Period Start Date
```

### Next Period Prediction
```javascript
Next Period = Last Period Start + Average Cycle Length
```

### Fertility Window
```javascript
Ovulation = Next Period - 14 days
Fertility Start = Ovulation - 5 days
Fertility End = Ovulation + 1 day
```

---

## 🚀 Production Deployment

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

### Deploy
Upload `dist/` folder to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting

---

## 📝 Code Quality

- ✅ Clean, readable code
- ✅ Consistent naming conventions
- ✅ Modular component structure
- ✅ Reusable components
- ✅ Custom hooks for logic separation
- ✅ Utility functions for calculations
- ✅ Context API for state management
- ✅ Responsive design patterns
- ✅ Production-ready architecture

---

## 🎓 Learning Resources

This project demonstrates:
- React functional components
- React Hooks (useState, useEffect, useContext, custom hooks)
- Context API for state management
- React Router for navigation
- Form handling and validation
- Tailwind CSS utility classes
- Recharts integration
- Component composition
- Protected routes
- Mock data patterns

---

## 📞 Support & Contribution

For questions, issues, or contributions:
1. Review the code structure
2. Check the documentation
3. Test locally
4. Submit issues or PRs

---

**Built with ❤️ by a Senior Frontend Engineer**
