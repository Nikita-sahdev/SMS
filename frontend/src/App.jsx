import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import SuperAdminDashboard from './pages/dashboard/SuperAdminDashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/super-admin/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/super-admin/dashboard" element={<SuperAdminDashboard />} />
        <Route path="*" element={<Navigate to="/super-admin/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
