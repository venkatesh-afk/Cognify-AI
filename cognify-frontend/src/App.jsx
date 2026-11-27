import React from 'react'
import Login from './pages/auth/Login'
import { Navigate, Route, Routes } from 'react-router-dom'
import Register from './pages/auth/Register'
import Dashboard from './pages/dashboard/Dashboard'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace /> } />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

     </Routes>
  )
}

export default App