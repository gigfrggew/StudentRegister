import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({children}) {
  const token=localStorage.getItem("token")

  if(!token){
    alert("you have to login first to acess this page")
    return <Navigate to="/login" replace />
  }
  return children
}

export default ProtectedRoute