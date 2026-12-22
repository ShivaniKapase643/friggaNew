import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { NotificationProvider } from './context/NotificationContext'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'
import NewApplication from './pages/NewApplication'
import About from './pages/About'
import './App.css'

function Workspace() {
  return (
    <AppProvider>
      <div className="app-shell">
        <Sidebar />
        <div className="main-column">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/applications" element={<Applications />} />
              <Route path="/new" element={<NewApplication />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="main-footer"><span>© {new Date().getFullYear()} JobTrack</span><span>Made for your next opportunity <span className="footer-heart">♥</span></span></footer>
        </div>
      </div>
    </AppProvider>
  )
}

export default function App() {
  return <BrowserRouter><NotificationProvider><Workspace /></NotificationProvider></BrowserRouter>
}
