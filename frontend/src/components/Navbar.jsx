import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import profile from "../assets/profile.svg"
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate=useNavigate()

    const {theme,setTheme}=useContext(ThemeContext)

    function studentList(){
      navigate("/students")
    }

  return (
    <div className="nav">
      <div className="nav-1">
        <button onClick={()=>navigate("/")} >Home</button>
        <button onClick={studentList}>StudentList</button>
      </div>
      <div className="nav-2">
        <button onClick={()=>setTheme("dark")}>Dark mode</button>
        <button onClick={()=>setTheme("light")}>Light mode</button>
      </div>
      <div className="profile-div">
        <button className="profile-btn">
          <img className='profile-icon' src={profile} alt="profile" />
        </button>
      </div>
      
    </div>
  )
}

export default Navbar