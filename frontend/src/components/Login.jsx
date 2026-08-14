import React, { useState } from "react";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import "../App.css";

function Login() {
    const {setIsLoggedIn}=useContext(AuthContext)
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(e) {
        e.preventDefault();

        if (email.trim() === "" || password.trim() === "") {
            alert("Email and password are required");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:5000/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem("token",response.data.token)
            setIsLoggedIn(true)

            console.log(response.data);

            // Later, when your backend sends JWT:
            // localStorage.setItem("token", response.data.token);

            alert("Login successful");

            setEmail("");
            setPassword("");

        } catch (error) {
            console.log("Login error:", error);

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Something went wrong while logging in");
            }
        }
    }

    return (
        <div className="login-page">

            <h1 className="login-title">Student Login</h1>

            <form className="login-form" onSubmit={handleLogin}>

                <input
                className="login-input"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                className="login-input"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="login-btn" type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;