import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Register from './components/Register.jsx'
import Navbar from './components/Navbar.jsx'
import { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext.jsx'
import StudentList from './components/StudentList.jsx'
import Login from './components/Login.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
function App() {
  const { theme } = useContext(ThemeContext)
  return (
    <BrowserRouter>
      <div className={theme}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/students" element={<ProtectedRoute><StudentList /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App