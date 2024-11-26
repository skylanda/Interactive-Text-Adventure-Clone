import React from "react";
import "./signup.css";

function Signup() {
    return <div className="signup">Signup</div>;
    <div className="login">
    <img src={logo} alt="logo" />
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button>Sign Up</button>
    </div>
    
}   

export default Signup;