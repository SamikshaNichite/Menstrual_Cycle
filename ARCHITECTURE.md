# 🏗️ Component Architecture & Relationships

## Component Hierarchy

```
App.jsx
│
├── AuthProvider
│   ├── CycleProvider
│   │   ├── SymptomsProvider
│   │   │   └── Router
│   │   │       ├── Login (Public Route)
│   │   │       │   └── useForm hook
│   │   │       │
│   │   │       └── DashboardLayout (Protected Route)
│   │   │           ├── Sidebar (Desktop)
│   │   │           ├── TopNavbar
│   │   │           ├── BottomNav (Mobile)
│   │   │           │
│   │   │           └── Outlet (Page Content)
│   │   │               │
│   │   │               ├── Dashboard
│   │   │               │   ├── CycleStatusCard
│   │   │               │   ├── NextPeriodCard
│   │   │               │   ├── CycleProgress
│   │   │               │   └── RecentSymptoms
│   │   │               │
│   │   │               ├── Calendar
│   │   │               │   └── Custom Calendar Grid
│   │   │               │
│   │   │               ├── Symptoms
│   │   │               │   ├── Symptom Checkboxes
│   │   │               │   └── Symptom History List
│   │   │               │
│   │   │               ├── Chat
│   │   │               │   ├── ChatContainer
│   │   │               │   │   └── ChatMessage (multiple)
│   │   │               │   └── ChatInput
│   │   │               │
│   │   │               └── Analytics
│   │   │                   ├── LineChart (Recharts)
│   │   │                   ├── BarChart (Recharts)
│   │   │                   └── PieChart (Recharts)
```

---

## Context Flow

```
┌─────────────────────────────────────────────────┐
│              AuthContext                        │
│  State: user                                    │
│  Methods: login(), logout()                     │
└─────────────────┬───────────────────────────────┘
                  │
                  ├─→ Login Page (login method)
                  ├─→ DashboardLayout (user, logout)
                  └─→ ProtectedRoute (user check)

┌─────────────────────────────────────────────────┐
│              CycleContext                       │
│  State: cycleData, periodDays, currentCycleDay  │
│  Methods: addPeriodDay(), removePeriodDay()     │
└─────────────────┬───────────────────────────────┘
                  │
                  ├─→ Dashboard (currentCycleDay, nextPeriod)
                  ├─→ Calendar (periodDays, add/remove methods)
                  └─→ CycleStatusCard (currentCycleDay)

┌─────────────────────────────────────────────────┐
│            SymptomsContext                      │
│  State: symptoms                                │
│  Methods: addSymptom(), getTodaySymptoms()      │
└─────────────────┬───────────────────────────────┘
                  │
                  ├─→ Dashboard (symptoms for RecentSymptoms)
                  └─→ Symptoms Page (all methods)
```

---

## Data Flow Diagram

```
User Action → Component → Context → State Update → Re-render

Example 1: Login Flow
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  User    │───→│  Login   │───→│   Auth   │───→│ Navigate │
│  Submits │    │  Page    │    │ Context  │    │   to     │
│  Form    │    │          │    │          │    │Dashboard │
└──────────┘    └──────────┘    └──────────┘    └──────────┘

Example 2: Mark Period Day
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  User    │───→│ Calendar │───→│  Cycle   │───→│ Calendar │
│  Clicks  │    │   Page   │    │ Context  │    │ Re-render│
│   Date   │    │          │    │          │    │          │
└──────────┘    └──────────┘    └──────────┘    └──────────┘

Example 3: Log Symptom
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  User    │───→│ Symptoms │───→│ Symptoms │───→│Dashboard │
│  Saves   │    │   Page   │    │ Context  │    │ Updates  │
│ Symptoms │    │          │    │          │    │          │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
```

---

## Component Dependencies

### Dashboard.jsx
```javascript
Imports:
- useCycle() from CycleContext
- useSymptoms() from SymptomsContext
- CycleStatusCard component
- NextPeriodCard component
- CycleProgress component
- RecentSymptoms component

Props Passed:
- currentCycleDay → CycleStatusCard, CycleProgress
- cycleLength → CycleStatusCard, CycleProgress
- nextPeriod → NextPeriodCard
- symptoms → RecentSymptoms
```

### Calendar.jsx
```javascript
Imports:
- useCycle() from CycleContext
- Utility functions from cycleCalculations

State:
- currentDate (local state)

Methods Used:
- addPeriodDay()
- removePeriodDay()
- getDaysInMonth()
- getFirstDayOfMonth()
```

### Symptoms.jsx
```javascript
Imports:
- useSymptoms() from SymptomsContext
- symptomsList from mockData

State:
- selectedSymptoms (local state)
- notes (local state)

Methods Used:
- addSymptom()
- getTodaySymptoms()
```

### Chat.jsx
```javascript
Imports:
- useChat() custom hook
- ChatContainer component
- ChatInput component

Hook Returns:
- messages array
- sendMessage() function
```

### Analytics.jsx
```javascript
Imports:
- Recharts components
- mockAnalyticsData
- Card component

No Context Dependencies (uses mock data)
```

---

## Custom Hooks

### useForm
```javascript
Purpose: Form state management and validation

Input:
- initialValues: object
- validate: function

Returns:
- values: object
- errors: object
- touched: object
- handleChange: function
- handleBlur: function
- handleSubmit: function
- reset: function

Used By:
- Login.jsx
```

### useChat
```javascript
Purpose: Chat message management

Input: None

Returns:
- messages: array
- sendMessage: function

Internal Logic:
- Manages message state
- Generates AI responses
- Handles timestamps

Used By:
- Chat.jsx
```

---

## Utility Functions

### cycleCalculations.js
```javascript
Functions:
├── calculateCycleDay(lastPeriodStart)
├── calculateNextPeriod(lastPeriodStart, cycleLength)
├── calculateFertilityWindow(nextPeriod)
├── getDaysInMonth(year, month)
├── getFirstDayOfMonth(year, month)
├── formatDate(date)
└── isDateInRange(date, start, end)

Used By:
- CycleContext
- Calendar.jsx
```

### validation.js
```javascript
Functions:
├── validateEmail(email)
├── validatePassword(password)
└── validateForm(formData)

Used By:
- Login.jsx (via useForm hook)
```

---

## Reusable Component Props

### Card
```javascript
Props:
- children: ReactNode
- className?: string
```

### CycleStatusCard
```javascript
Props:
- currentDay: number
- cycleLength: number
```

### NextPeriodCard
```javascript
Props:
- nextPeriod: Date
```

### CycleProgress
```javascript
Props:
- currentDay: number
- cycleLength: number
```

### RecentSymptoms
```javascript
Props:
- symptoms: Array<Symptom>
```

### ChatContainer
```javascript
Props:
- messages: Array<Message>
```

### ChatMessage
```javascript
Props:
- message: { id, text, sender, timestamp }
```

### ChatInput
```javascript
Props:
- onSend: (text: string) => void
```

---

## Routing & Navigation

```
Route Protection Flow:

User visits /dashboard
        ↓
ProtectedRoute checks AuthContext
        ↓
    ┌───────┴───────┐
    │               │
User exists?    No user?
    │               │
    ↓               ↓
Render page    Redirect to /login
```

---

## State Management Strategy

### Local State (useState)
Used for:
- Form inputs
- UI toggles
- Temporary data
- Component-specific state

Examples:
- Calendar: currentDate
- Symptoms: selectedSymptoms, notes
- Chat: input field

### Context State
Used for:
- Global app state
- Shared data across components
- User authentication
- Cycle data
- Symptoms history

Examples:
- AuthContext: user
- CycleContext: cycleData, periodDays
- SymptomsContext: symptoms array

---

## Component Communication Patterns

### Parent → Child (Props)
```javascript
<CycleStatusCard currentDay={5} cycleLength={28} />
```

### Child → Parent (Callbacks)
```javascript
<ChatInput onSend={(text) => handleSend(text)} />
```

### Sibling → Sibling (Context)
```javascript
// Component A updates context
addSymptom(data)

// Component B reads from context
const { symptoms } = useSymptoms()
```

---

## Performance Considerations

### Optimizations Used:
- ✅ Context split into 3 providers (Auth, Cycle, Symptoms)
- ✅ Local state for UI-only changes
- ✅ Memoization opportunities (can add useMemo/useCallback)
- ✅ Component code splitting via React Router
- ✅ Lazy loading ready (can add React.lazy)

### Future Optimizations:
- Add React.memo for expensive components
- Use useCallback for event handlers
- Implement useMemo for calculations
- Add React.lazy for route-based code splitting

---

## Testing Strategy (Recommended)

### Unit Tests
- Utility functions (cycleCalculations, validation)
- Custom hooks (useForm, useChat)
- Individual components

### Integration Tests
- Context providers
- Form submissions
- Navigation flows

### E2E Tests
- Login flow
- Calendar interactions
- Symptom logging
- Chat functionality

---

**This architecture ensures:**
- 🎯 Clear separation of concerns
- 🔄 Predictable data flow
- 🧩 Reusable components
- 📦 Modular code structure
- 🚀 Scalable architecture
