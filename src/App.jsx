import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CycleProvider } from './context/CycleContext'
import { SymptomsProvider } from './context/SymptomsContext'
import { useAuth } from './context/AuthContext'
import DashboardLayout from './layouts/DashboardLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Calendar from './pages/Calendar'
import Symptoms from './pages/Symptoms'
import Chat from './pages/Chat'
import Analytics from './pages/Analytics'

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

function App() {
  return (
    <AuthProvider>
      <CycleProvider>
        <SymptomsProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                <Route index element={<Navigate to="/dashboard" />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="calendar" element={<Calendar />} />
                <Route path="symptoms" element={<Symptoms />} />
                <Route path="chat" element={<Chat />} />
                <Route path="analytics" element={<Analytics />} />
              </Route>
            </Routes>
          </Router>
        </SymptomsProvider>
      </CycleProvider>
    </AuthProvider>
  )
}

export default App
