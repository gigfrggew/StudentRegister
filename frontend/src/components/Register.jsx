import React, { useState } from 'react'
import "../App.css"
import axios from "axios"
function Register() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password,setPassword]=useState("")
    const [gender,setGender]=useState("")
    const [degree,setDegree]=useState("")
    const [hobbies,setHobbies]=useState([])

    function handleHobbyChange(e){
        const value=e.target.value;
        const checked=e.target.checked;

        if(checked){
            setHobbies(prev=>[...prev,value])
        }
        else{
           const unchecked=hobbies.filter((hobby)=>hobby!=value)
            setHobbies(unchecked)
        }
    }
    async function handleRegister(e){
        e.preventDefault()
        if(name.trim()==="" || email.trim()==="" ||password.trim()==="" || gender.trim()==="" || degree.trim()==="" ||hobbies.length===0){
            alert("all fields need to be filled ")
            return;
        }
        const user={
            name,
            email,
            password,
            gender,
            degree,
            hobbies
        }

        await axios.post("http://localhost:5000/signup",user)
    
        console.log(user)
        alert("signup successfull");

        setName("")
        setEmail("")
        setPassword("")
        setGender("")
        setDegree("")
        setHobbies([])
    }
    return (
        <div className="main">
            <div className="form-title">
                <h1>Student Registration Form</h1>
            </div>
            <form className="register-form">
                <div>
                    <input type="text"
                        placeholder="enter your name"
                        className="in-name"
                        value={name}
                        onChange={((e) => setName(e.target.value))}
                    />
                    

                    <div className="gender">
                        <label>
                            <input name="gender" type="radio" value="male" checked={gender ==="male"} onChange={((e)=>setGender(e.target.value))}/> Male
                        </label>
                        <label>
                            <input name="gender" type="radio" value="female" checked={gender ==="female"} onChange={((e)=>setGender(e.target.value))} /> Female
                        </label>
                        <label>
                            <input name="gender" type="radio" value="other" checked={gender ==="other"} onChange={((e)=>setGender(e.target.value))} /> Other
                        </label>
                    </div>

                    <div className="degree">
                        <label>
                            <select value={degree} onChange={(e)=>setDegree(e.target.value)} >
                                <option value="" disabled hidden >Select degree</option>
                                <option>B.E</option>
                                <option>B.Com</option>
                                <option>BCA</option>
                                <option>ITI/Diploma</option>
                            </select>
                        </label>
                    </div>

                    <input type="email"
                        placeholder="enter your email"
                        value={email}
                        className="in-email"
                        onChange={((e) => setEmail(e.target.value))}
                    />

                    <input type="password"
                        placeholder="enter your password"
                        value={password}
                        className="in-email"
                        onChange={((e) => setPassword(e.target.value))}
                    />

                    <div className="in-checkbox">
                        <label >
                            <input type="checkbox" value="dancing" checked={hobbies.includes("dancing")} onChange={handleHobbyChange} />Dancing
                        </label>
                        <label>
                            <input type="checkbox" value="singing" checked={hobbies.includes("singing")}  onChange={handleHobbyChange} />Singing
                        </label>
                        <label>
                            <input type="checkbox" value="coding" checked={hobbies.includes("coding")}  onChange={handleHobbyChange} />Coding
                        </label>
                    </div>

                    <button className="register-btn" onClick={handleRegister}>Register</button>
                </div>

            </form>
        </div>
    )
}

export default Register