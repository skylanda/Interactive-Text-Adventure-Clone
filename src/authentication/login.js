import React from "react";
import "./login.css";

function Login() {
    
    return (
        <div className="login">
            <img src={logo} alt="logo" />
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button>Log In</button>
        </div>
    );  
}

export default Login;
