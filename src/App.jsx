import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import MainLayout from './layouts/MainLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Role from './pages/Setting/role/Role.jsx'
import Permission from './pages/Setting/permission/Permission.jsx'

function App() {
  return (
    <Routes>
       <Route path='/login' element={<Login />}/>
        <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/role" element={<Role/>} />
        <Route path="/permission" element={<Permission/>} />
       
      </Route>
    </Routes>
  )
}

export default App
