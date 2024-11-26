import React from "react";
import "./signup.css";
// import logo from "path-to-your-logo"; // You need to import your logo

function Signup() {
    return (
        <div className="signup">
            <div className="login">
                <img src={logo} alt="logo" />
                <input type="email" placeholder="Email" />
                <input type="text" placeholder="Username" />
                <input type="password" placeholder="Password" />
                <button>Sign Up</button>
            </div>
        </div>
    );
}   

export default Signup;