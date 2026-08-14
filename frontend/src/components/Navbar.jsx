import React from 'react'
import { useContext,useState } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import profile from "../assets/profile.svg"
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

function Navbar() {
  const navigate=useNavigate()
  const {isLoggedIn,setIsLoggedIn}=useContext(AuthContext)

    const {theme,setTheme}=useContext(ThemeContext)
    const [clicked,setClicked]=useState(false)


    function studentList(){
      navigate("/students")
    }

    function handleSignUp(){
      navigate("/")
    }

    function handleLogin(){
      navigate("/login")
    }
    function handleLogOut(){
      navigate("/login")
      localStorage.removeItem("token")
      setIsLoggedIn(false)
    }

    function profileClick(){
      setClicked(!clicked)
    }

  return (
    <div className="nav">
      <div className="nav-1">
        <button onClick={()=>navigate("/")} >Home</button>
        {isLoggedIn &&
        <button onClick={studentList}>StudentList</button>
        }
      </div>
      <div className="nav-2">
        <button onClick={()=>setTheme("dark")}>Dark mode</button>
        <button onClick={()=>setTheme("light")}>Light mode</button>
      </div>
      <div className="profile-div">
        <button onClick={profileClick} className="profile-btn">
          <img className='profile-icon' src={profile} alt="profile" />
        </button>
        {clicked && isLoggedIn &&
        <div>
          <button onClick={handleLogOut}>Log Out</button>
        </div>
        }
        {clicked && !isLoggedIn &&
        <div>
          <button onClick={handleSignUp}>SignUp</button>
          <button onClick={handleLogin}>LogIn</button>
        </div>
        }
      </div>
      
    </div>
  )
}

export default Navbar